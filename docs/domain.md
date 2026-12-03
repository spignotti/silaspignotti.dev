# Domain, Mail und Search Console

Zugangsdaten stehen in Infisical, nicht hier.

- DNS: Cloudflare (Nameserver konnor und anastasia).
- Eingehende Mail: Cloudflare Email Routing (MX route1–3.mx.cloudflare.net), leitet `mail@silaspignotti.dev` an das Gmail-Postfach weiter.
- Ausgehende Mail: Gmail „Senden als“ `mail@silaspignotti.dev` über Brevo-SMTP.
- Einträge: SPF `include:_spf.mx.cloudflare.net include:spf.brevo.com ~all`; DKIM Brevo (`brevo1`/`brevo2._domainkey`, CNAME auf Brevo) und Cloudflare (`cf2024-1._domainkey`); DMARC `p=none`, Berichte an Brevo; Brevo-Bestätigungscode als TXT.
- Offen: Gmail-Bestätigung für „Senden als“ nicht geprüft, noch keine Mail von der Adresse gesendet. DMARC kann auf `quarantine`, sobald Mails sauber durchlaufen.
- Search Console: Domain-Property `silaspignotti.dev` im Google-Konto von Silas, bestätigt per TXT `google-site-verification` (nicht löschen). Sitemap `https://silaspignotti.dev/sitemap.xml` eingereicht. Probleme kommen per Mail von `sc-noreply@google.com`; der Beruf-Lauf liest sie monatlich.
