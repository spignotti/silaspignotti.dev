import { EmailMessage } from 'cloudflare:email'

// The contact form on the imprint posts here; the message goes to Silas's mailbox.
const FROM = 'mail@silaspignotti.dev'
const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

const base64 = (text) => {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/(.{76})/g, '$1\r\n')
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname !== '/api/contact' || request.method !== 'POST') return new Response('Not found', { status: 404 })
    if (request.headers.get('origin') !== url.origin || Number(request.headers.get('content-length') ?? 0) > 20000) {
      return new Response('Bad request', { status: 400 })
    }

    const form = await request.formData()
    const field = (key) => String(form.get(key) ?? '').trim()
    const back = field('lang') === 'en' ? '/en/legal-notice/' : '/impressum/'
    const done = (ok) => Response.redirect(new URL(`${back}?sent=${ok ? 1 : 0}#contact-form`, url).href, 303)

    // A filled hidden field means a bot: answer as if it had worked.
    if (field('website')) return done(true)

    const name = field('name')
    const email = field('email')
    const message = field('message')
    if (!name || name.length > 100 || email.length > 200 || !EMAIL.test(email) || !message || message.length > 5000) return done(false)

    const raw = [
      `From: Kontaktformular <${FROM}>`,
      `To: <${env.CONTACT_TO}>`,
      `Reply-To: <${email}>`,
      'Subject: Kontaktformular silaspignotti.dev',
      `Message-ID: <${crypto.randomUUID()}@silaspignotti.dev>`,
      `Date: ${new Date().toUTCString().replace('GMT', '+0000')}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=utf-8',
      'Content-Transfer-Encoding: base64',
      '',
      base64(`Name: ${name}\nE-Mail: ${email}\n\n${message}\n`),
    ].join('\r\n')

    try {
      await env.MAIL.send(new EmailMessage(FROM, env.CONTACT_TO, raw))
      return done(true)
    } catch (error) {
      console.error('contact form: send failed', error)
      return done(false)
    }
  },
}
