// Writes the diagram and chart figures for tourengenie, berlin-lst-downscaling and
// urban-tree-transfer, social-studio (DE + EN) and the non-raster covers into src/assets/figures.
// Geometry is authored here by hand; the script only swaps the language strings.
// Usage: node scripts/figures.mjs .
import fs from 'node:fs'
import path from 'node:path'
const ROOT = process.argv[2]
const F = (p) => path.join(ROOT, 'src/assets/figures', p)

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const r1 = (n) => Math.round(n * 10) / 10
function box(x, y, w, h, cls = 'fig-box') { return `<rect class="${cls}" x="${r1(x + 0.75)}" y="${r1(y + 0.75)}" width="${r1(w - 1.5)}" height="${r1(h - 1.5)}" rx="6"/>` }
function label(cx, cy, lines, cls = 'fig-t', lh = 18, anchor = 'middle') {
  const first = cy - ((lines.length - 1) * lh) / 2 + 5
  return lines.map((t, i) => `<text class="${cls}" x="${r1(cx)}" y="${r1(first + i * lh)}" text-anchor="${anchor}">${esc(t)}</text>`).join('\n  ')
}
function arrow(x1, x2, y, head = 'fig-head-muted') { return `<path class="fig-ln" d="M${r1(x1 + 3)} ${y}H${r1(x2 - 7)}"/>\n  <path class="${head}" d="M${r1(x2 - 2)} ${y}l-7 -4.5v9z"/>` }
function svg({ id, w, h, title, desc, body, wide = true }) {
  return `<svg class="figure-svg${wide ? ' fig-wide' : ''}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${id}-t ${id}-d">
  <title id="${id}-t">${esc(title)}</title>
  <desc id="${id}-d">${esc(desc)}</desc>
  ${body.trim()}
</svg>
`
}
const write = (p, s) => { fs.mkdirSync(path.dirname(F(p)), { recursive: true }); fs.writeFileSync(F(p), s); console.log(p, s.length) }

// ======================= tourengenie/objective =======================
{
  const L = {
    de: {
      title: 'Feste Rangfolge im Ziel',
      desc: 'Vier Zeilen untereinander, jede mit einer Rangzahl, einem Ziel und einer Notiz, wann diese Stufe entscheidet. Rang 1: alle fälligen Aufträge eingeplant, zählt immer zuerst. Rang 2: möglichst wenige Touren, bei gleich vielen eingeplanten Aufträgen. Rang 3: möglichst wenig Fahrzeit, bei gleicher Tourenzahl. Rang 4: möglichst kurze Distanz, bei gleicher Fahrzeit. Eine Klammer rechts fasst die vier Zeilen zusammen: eine ganzzahlige Zielfunktion, jede Stufe wiegt mehr als alle darunter. Hervorgehoben ist Rang 1.',
      goals: ['Alle fälligen Aufträge eingeplant', 'Möglichst wenige Touren', 'Möglichst wenig Fahrzeit', 'Möglichst kurze Distanz'],
      notes: [['zählt immer zuerst'], ['bei gleich vielen', 'eingeplanten Aufträgen'], ['bei gleicher Tourenzahl'], ['bei gleicher Fahrzeit']],
      bracket: ['Eine ganzzahlige Zielfunktion:', 'jede Stufe wiegt mehr als alle darunter'],
    },
    en: {
      title: 'A fixed ranking in the objective',
      desc: 'Four rows, each with a rank number, a goal and a note on when that level decides. Rank 1: all due jobs planned, always counts first. Rank 2: as few tours as possible, if the same number of jobs is planned. Rank 3: as little travel time as possible, if the tour count is equal. Rank 4: as short a distance as possible, if the travel time is equal. A bracket on the right joins the four rows: one integer objective, each level outweighs all levels below. Rank 1 is highlighted.',
      goals: ['All due jobs planned', 'As few tours as possible', 'As little travel time as possible', 'As short a distance as possible'],
      notes: [['always counts first'], ['if the same number of', 'jobs is planned'], ['if the tour count is equal'], ['if the travel time is equal']],
      bracket: ['One integer objective:', 'each level outweighs all levels below'],
    },
  }
  for (const [lang, t] of Object.entries(L)) {
    const p = []
    t.goals.forEach((goal, i) => {
      const y = 8 + i * 52, cy = y + 22, focal = i === 0
      p.push(`<text class="fig-num" x="12" y="${cy + 5}" text-anchor="middle">${i + 1}</text>`)
      p.push(box(24, y, 300, 44, focal ? 'fig-focus' : 'fig-box'))
      p.push(label(174, cy, [goal], focal ? 'fig-t-on' : 'fig-t'))
      p.push(label(336, cy, t.notes[i], 'fig-t-s', 15, 'start'))
    })
    p.push(`<path class="fig-ln" d="M545 8H552V208H545"/>`)
    p.push(label(564, 108, t.bracket, 'fig-t-s', 15, 'start'))
    write(`tourengenie/objective.${lang}.svg`, svg({ id: 'fig-tg-objective', w: 840, h: 224, title: t.title, desc: t.desc, body: p.join('\n  ') }))
  }
}

// ======================= tourengenie/travel-cache =======================
{
  const L = {
    de: {
      title: 'Ein neuer Stopp braucht nur 2n Kanten',
      desc: 'Quadratische Fahrzeitmatrix mit sieben Zeilen und sieben Spalten, Felder von 22 Pixeln mit drei Pixeln Abstand. Oben links liegen die sechs vorhandenen Stopps als 6 mal 6 Felder, sie sind ruhig gefüllt. Die siebte Zeile und die siebte Spalte gehören zum neuen Stopp und sind die einzige akzentfarbene Fläche. Das Feld unten rechts, neuer Stopp zu neuem Stopp, bleibt leer. Die Achsen sind beschriftet: oben nach, links von, unter der siebten Spalte und neben der siebten Zeile neu. Rechts stehen drei Legendeneinträge: n vorhandene Stopps belegen n² Kanten im Cache; ein neuer Stopp braucht nur 2n neue Kanten, hin und zurück; die ganze Matrix neu zu berechnen hieße n² Kanten.',
      after: 'nach', before: 'von', fresh: 'neu',
      legend: [
        ['fig-bar', 'n vorhandene Stopps: n² Kanten liegen im Cache'],
        ['fig-focus', 'Neuer Stopp: nur 2n neue Kanten, hin und zurück'],
        ['fig-box-quiet fig-dash', 'Ganze Matrix neu berechnen: n² Kanten'],
      ],
    },
    en: {
      title: 'A new stop needs only 2n edges',
      desc: 'Square travel time matrix with seven rows and seven columns, cells of 22 pixels with three pixel gaps. The top left holds the six existing stops as a 6 by 6 field, filled quietly. The seventh row and the seventh column belong to the new stop and are the only accent area. The bottom right cell, new stop to new stop, stays empty. The axes are labelled: to on top, from on the left, new under the seventh column and beside the seventh row. The legend on the right reads: n existing stops occupy n² edges in the cache; a new stop needs only 2n new edges, there and back; recomputing the whole matrix would mean n² edges.',
      after: 'to', before: 'from', fresh: 'new',
      legend: [
        ['fig-bar', 'n existing stops: n² edges are already cached'],
        ['fig-focus', 'New stop: only 2n new edges, there and back'],
        ['fig-box-quiet fig-dash', 'Recomputing the whole matrix: n² edges'],
      ],
    },
  }
  const s = 22, gap = 3, pitch = s + gap, x0 = 48, y0 = 24
  for (const [lang, t] of Object.entries(L)) {
    const p = []
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const cls = r < 6 && c < 6 ? 'fig-bar' : r === 6 && c === 6 ? 'fig-box-quiet' : 'fig-focus'
        p.push(`<rect class="${cls}" x="${x0 + c * pitch}" y="${y0 + r * pitch}" width="${s}" height="${s}"/>`)
      }
    }
    p.push(`<text class="fig-t-s" x="${x0 + 3.5 * pitch}" y="14" text-anchor="middle">${esc(t.after)}</text>`)
    p.push(`<text class="fig-t-s" x="12" y="110" text-anchor="middle" transform="rotate(-90 12 110)">${esc(t.before)}</text>`)
    p.push(`<text class="fig-t-s" x="${x0 + 6 * pitch + s / 2}" y="${y0 + 7 * pitch - gap + 16}" text-anchor="middle">${esc(t.fresh)}</text>`)
    p.push(`<text class="fig-t-s" x="${x0 + 7 * pitch - gap + 8}" y="${y0 + 6 * pitch + s / 2 + 4}">${esc(t.fresh)}</text>`)
    t.legend.forEach(([cls, text], i) => {
      const yy = 70 + i * 40
      p.push(`<rect class="${cls}" x="268" y="${yy - 15}" width="20" height="20" rx="2"/>`)
      p.push(`<text class="fig-t-sm" x="298" y="${yy - 1}">${esc(text)}</text>`)
    })
    write(`tourengenie/travel-cache.${lang}.svg`, svg({ id: 'fig-tg-cache', w: 840, h: 240, title: t.title, desc: t.desc, body: p.join('\n  ') }))
  }
}

// ======================= tourengenie/release =======================
{
  const L = {
    de: {
      title: 'Von der Entwicklung in den Betrieb',
      desc: 'Drei Kästen von links nach rechts: Entwicklung, Staging, Produktion. Über dem ersten Pfeil steht Tests und Sicherheits-Scans, über dem zweiten steht signiertes Release, nachts ausgeliefert. Unter Produktion liegt gestrichelt die vorherige Version. Ein gestrichelter Weg führt von Produktion hinunter und mit zwei Pfeilspitzen wieder hinauf, beschriftet Deploy schlägt fehl: automatischer Rollback. Hervorgehoben ist Produktion.',
      stages: ['Entwicklung', 'Staging', 'Produktion'],
      a: 'Tests und Sicherheits-Scans', b: 'Signiertes Release, nachts ausgeliefert',
      prev: 'Vorherige Version', rollback: 'Deploy schlägt fehl: automatischer Rollback',
    },
    en: {
      title: 'From development to production',
      desc: 'Three boxes from left to right: development, staging, production. Above the first arrow: tests and security scans; above the second: signed release, shipped nightly. Below production lies the previous version in a dashed box. A dashed path runs from production down and back up with two arrow heads, labelled deploy fails: automatic rollback. Production is highlighted.',
      stages: ['Development', 'Staging', 'Production'],
      a: 'Tests and security scans', b: 'Signed release, shipped nightly',
      prev: 'Previous version', rollback: 'Deploy fails: automatic rollback',
    },
  }
  for (const [lang, t] of Object.entries(L)) {
    const p = [], xs = [8, 322, 636], cy = 56
    t.stages.forEach((name, i) => {
      const focal = i === 2
      p.push(box(xs[i], 24, 196, 64, focal ? 'fig-focus' : 'fig-box'))
      p.push(label(xs[i] + 98, cy, [name], focal ? 'fig-t-on' : 'fig-t'))
    })
    p.push(arrow(204, 318, cy))
    p.push(arrow(518, 632, cy, 'fig-head'))
    p.push(`<text class="fig-t-s" x="261" y="18" text-anchor="middle">${esc(t.a)}</text>`)
    p.push(`<text class="fig-t-s" x="575" y="18" text-anchor="middle">${esc(t.b)}</text>`)
    p.push(box(636, 130, 196, 44, 'fig-box-quiet fig-dash'))
    p.push(label(734, 152, [t.prev]))
    p.push(`<path class="fig-ln fig-dash" d="M714 92V120"/>`)
    p.push(`<path class="fig-head-muted" d="M714 127l-4.5 -7h9z"/>`)
    p.push(`<path class="fig-ln fig-dash" d="M754 126V98"/>`)
    p.push(`<path class="fig-head-muted" d="M754 91l-4.5 7h9z"/>`)
    p.push(`<text class="fig-t-s" x="694" y="114" text-anchor="end">${esc(t.rollback)}</text>`)
    write(`tourengenie/release.${lang}.svg`, svg({ id: 'fig-tg-release', w: 840, h: 190, title: t.title, desc: t.desc, body: p.join('\n  ') }))
  }
}

// ======================= berlin-lst-downscaling/data-flow =======================
{
  const L = {
    de: { title: 'Von den Rohdaten zur Temperatur auf 10 m', desc: 'Datenfluss von links nach rechts: Quellen (Landsat 8/9, Sentinel-2, Berliner Geodaten, ERA5-Land), Szenenauswahl, analysefertige Raster, dazu Kontext aus Morphologie, Schatten und Wetter, daraus ein Feature-Stack, ein U-Net und die Temperatur auf 10 m. Hervorgehoben ist der Feature-Stack.',
      src: ['Landsat 8/9', 'Sentinel-2', 'Berliner Geodaten', 'ERA5-Land'], sel: ['Szenenauswahl'], ras: ['analysefertige', 'Raster'], stk: ['Feature-Stack'], net: ['U-Net'], out: ['Temperatur', 'auf 10 m'], ctx: 'Kontext', ctxs: 'Morphologie, Schatten, Wetter' },
    en: { title: 'From raw data to temperature at 10 m', desc: 'Data flow from left to right: sources (Landsat 8/9, Sentinel-2, Berlin geodata, ERA5-Land), scene selection, analysis-ready rasters, plus context from morphology, shadows and weather, combined into a feature stack, a U-Net and temperature at 10 m. The feature stack is highlighted.',
      src: ['Landsat 8/9', 'Sentinel-2', 'Berlin geodata', 'ERA5-Land'], sel: ['Scene', 'selection'], ras: ['Analysis-ready', 'rasters'], stk: ['Feature stack'], net: ['U-Net'], out: ['Temperature', 'at 10 m'], ctx: 'Context', ctxs: 'morphology, shadows, weather' },
  }
  for (const [lang, t] of Object.entries(L)) {
    const p = [], cy = 65, top = 33
    t.src.forEach((s, i) => { const y = i * 34; p.push(box(0, y, 140, 28, 'fig-box-quiet')); p.push(`<text class="fig-t-sm" x="12" y="${y + 18}">${s}</text>`) })
    p.push(`<path class="fig-ln" d="M140 14H152M140 48H152M140 82H152M140 116H152M152 14V116M152 65H167"/>`)
    p.push(`<path class="fig-head-muted" d="M172 65l-7 -4.5v9z"/>`)
    const nodes = [[174, 116, t.sel], [320, 110, t.ras], [460, 128, t.stk], [618, 72, t.net], [724, 116, t.out]]
    // back layers of the stack, offset up-right
    p.push(`<rect class="fig-focus-ring" x="${460 + 12}" y="${top - 12}" width="128" height="64" rx="6"/>`)
    p.push(`<rect class="fig-focus-ring" x="${460 + 6}" y="${top - 6}" width="128" height="64" rx="6"/>`)
    nodes.forEach(([x, w, lines], i) => { const f = i === 2; p.push(box(x, top, w, 64, f ? 'fig-focus' : 'fig-box')); p.push(label(x + w / 2, cy, lines, f ? 'fig-t-on' : 'fig-t')) })
    for (let i = 0; i < 4; i++) p.push(arrow(nodes[i][0] + nodes[i][1], nodes[i + 1][0], cy, i === 1 || i === 2 ? 'fig-head' : 'fig-head-muted'))
    // context, fed from the sources, into the stack
    p.push(box(340, 136, 248, 54, 'fig-box'))
    p.push(`<text class="fig-t-b" x="356" y="158">${t.ctx}</text>`)
    p.push(`<text class="fig-t-s" x="356" y="177">${t.ctxs}</text>`)
    p.push(`<path class="fig-ln" d="M70 130V163H333"/>`)
    p.push(`<path class="fig-head-muted" d="M338 163l-7 -4.5v9z"/>`)
    p.push(`<path class="fig-ln" d="M524 136V105"/>`)
    p.push(`<path class="fig-head" d="M524 98l-4.5 7h9z"/>`)
    write(`berlin-lst-downscaling/data-flow.${lang}.svg`, svg({ id: 'fig-lst-flow', w: 840, h: 190, title: t.title, desc: t.desc, body: p.join('\n  ') }))
  }
}

// ======================= berlin-lst-downscaling/pseudo-pairs =======================
{
  const L = {
    de: {
      title: 'Eine Ebene gröber trainieren, eine Ebene feiner anwenden',
      desc: 'Zwei Zeilen, beschriftet Training und Anwendung. In der Training-Zeile geht ein grobes Raster aus 2 mal 2 Zellen als Eingang 1000 m in das U-Net und kommt als mittleres Raster aus 6 mal 6 Zellen heraus, Ziel 100 m (Landsat). In der Anwendung-Zeile geht das mittlere Raster als Eingang 100 m hinein und kommt als feines Raster aus 18 mal 18 Zellen heraus, Ausgabe 10 m. Dasselbe U-Net steht zwischen Eingang und Ausgang beider Zeilen und ist hervorgehoben, in beiden Schritten gleich. Rechts neben der Ausgabe führt ein Pfeil zu einer ruhigen Box Bewertung auf 100 m: die 10-m-Ausgabe zusammengefasst, mit Landsat verglichen.',
      rows: ['Training', 'Anwendung'],
      in1: 'Eingang 1000 m', out1: 'Ziel 100 m (Landsat)', in2: 'Eingang 100 m', out2: 'Ausgabe 10 m',
      net: 'U-Net', netSub: ['in beiden', 'Schritten gleich'],
      eval: 'Bewertung auf 100 m', evalSub: ['10-m-Ausgabe zusammengefasst,', 'mit Landsat verglichen'],
    },
    en: {
      title: 'Train one level coarser, apply one level finer',
      desc: 'Two rows, labelled training and application. In the training row a coarse raster of 2 by 2 cells goes as input 1000 m into the U-Net and comes out as a middle raster of 6 by 6 cells, target 100 m (Landsat). In the application row the middle raster goes in as input 100 m and comes out as a fine raster of 18 by 18 cells, output 10 m. The same U-Net sits between the inputs and outputs of both rows and is highlighted, the same in both steps. To the right of the output an arrow leads to a quiet box evaluation at 100 m: the 10 m output aggregated, compared with Landsat.',
      rows: ['Training', 'Application'],
      in1: 'Input 1000 m', out1: 'Target 100 m (Landsat)', in2: 'Input 100 m', out2: 'Output 10 m',
      net: 'U-Net', netSub: ['the same in', 'both steps'],
      eval: 'Evaluation at 100 m', evalSub: ['10 m output aggregated,', 'compared with Landsat'],
    },
  }
  const raster = (x, y, n) => {
    const size = 72, c = size / n
    let d = ''
    for (let i = 1; i < n; i++) d += `M${r1(x + i * c)} ${y}V${y + size}M${x} ${r1(y + i * c)}H${x + size}`
    return `<rect class="fig-box-quiet" x="${x}" y="${y}" width="${size}" height="${size}"/>\n  <path class="fig-box-quiet" d="${d}"/>`
  }
  for (const [lang, t] of Object.entries(L)) {
    const p = [], sizes = [2, 6, 18]
    p.push(`<text class="fig-hd" x="8" y="75">${esc(t.rows[0])}</text>`)
    p.push(`<text class="fig-hd" x="8" y="215">${esc(t.rows[1])}</text>`)
    p.push(raster(80, 34, sizes[0]))
    p.push(raster(80, 174, sizes[1]))
    p.push(raster(460, 34, sizes[1]))
    p.push(raster(460, 174, sizes[2]))
    p.push(label(116, 122, [t.in1], 'fig-t-s'))
    p.push(label(116, 262, [t.in2], 'fig-t-s'))
    p.push(label(496, 122, [t.out1], 'fig-t-s'))
    p.push(label(496, 262, [t.out2], 'fig-t-s'))
    p.push(box(252, 18, 140, 264, 'fig-focus'))
    p.push(`<text class="fig-t-on" x="322" y="144" text-anchor="middle">${esc(t.net)}</text>`)
    p.push(label(322, 172, t.netSub, 'fig-t-on-s', 16))
    p.push(arrow(152, 252, 70))
    p.push(arrow(152, 252, 210))
    p.push(arrow(392, 460, 70))
    p.push(arrow(392, 460, 210))
    p.push(arrow(532, 588, 210))
    p.push(box(588, 172, 248, 76, 'fig-box'))
    p.push(label(712, 196, [t.eval]))
    p.push(label(712, 226, t.evalSub, 'fig-t-s', 16))
    write(`berlin-lst-downscaling/pseudo-pairs.${lang}.svg`, svg({ id: 'fig-lst-pairs', w: 840, h: 300, title: t.title, desc: t.desc, body: p.join('\n  ') }))
  }
}

// ======================= berlin-lst-downscaling/ablation =======================
{
  const L = {
    de: {
      title: 'Ein festes Modell, wechselnde Eingänge',
      desc: 'Matrix mit neun Zeilen und sechs Spalten für Gruppen von Eingangsdaten, rechts daneben eine schmale Spalte für das Trainingsziel. Die ersten drei Spalten tragen die gemeinsame Überschrift Spektral: Blau, Grün und SWIR; Rot, NIR, NDBI und Albedo; NDVI und NDWI. Es folgen Morphologie, Schatten und Wetter. Die Zeilen stehen in zwei Gruppen; ein gefülltes Quadrat heißt enthalten, ein Umriss heißt nicht enthalten. Gruppen hinzufügen: Stufe 1 nutzt die drei spektralen Spalten, Stufe 2 zusätzlich Morphologie, Stufe 3 zusätzlich Schatten, Stufe 4 zusätzlich Wetter, Stufe 5 alle sechs Gruppen mit thermalsensitivem Trainingsziel. Je eine Gruppe weglassen: ohne Morphologie, ohne Schatten, ohne NDVI und NDWI sowie ohne Rot, NIR und Indizes. Rechts spannt ein hervorgehobener Kasten über alle Zeilen: dasselbe U-Net in allen Läufen, jede Zeile ist mit einer dünnen Linie verbunden. Darunter steht: Ohne Wetter entspricht Stufe 3.',
      super: 'Spektral',
      heads: [['Blau, Grün,', 'SWIR'], ['Rot, NIR,', 'NDBI, Albedo'], ['NDVI,', 'NDWI'], ['Morphologie'], ['Schatten'], ['Wetter']],
      target: ['Trainingsziel'],
      targetNote: 'thermalsensitiv',
      groups: [
        { name: 'Gruppen hinzufügen', rows: [
          [['Stufe 1'], [1, 1, 1, 0, 0, 0]],
          [['Stufe 2'], [1, 1, 1, 1, 0, 0]],
          [['Stufe 3'], [1, 1, 1, 1, 1, 0]],
          [['Stufe 4'], [1, 1, 1, 1, 1, 1]],
          [['Stufe 5'], [1, 1, 1, 1, 1, 1], true],
        ] },
        { name: 'Je eine Gruppe weglassen', rows: [
          [['ohne Morphologie'], [1, 1, 1, 0, 1, 1]],
          [['ohne Schatten'], [1, 1, 1, 1, 0, 1]],
          [['ohne NDVI und NDWI'], [1, 1, 0, 1, 1, 1]],
          [['ohne Rot, NIR', 'und Indizes'], [1, 0, 0, 1, 1, 1]],
        ] },
      ],
      net: 'U-Net', netSub: ['in allen Läufen', 'gleich'],
      note: 'Ohne Wetter entspricht Stufe 3.',
    },
    en: {
      title: 'One fixed model, changing inputs',
      desc: 'Matrix with nine rows and six columns for groups of input data, plus a narrow column for the training target on the right. The first three columns share the header Spectral: blue, green and SWIR; red, NIR, NDBI and albedo; NDVI and NDWI. Morphology, shadows and weather follow. The rows sit in two groups; a filled square means included, an outline means not included. Adding groups: stage 1 uses the three spectral columns, stage 2 adds morphology, stage 3 adds shadows, stage 4 adds weather, stage 5 uses all six groups with a thermal-aware training target. Leaving one group out: without morphology, without shadows, without NDVI and NDWI, and without red, NIR and indices. On the right a highlighted box spans all rows: the same U-Net in every run, each row joined to it by a thin line. Below it: without weather is the same as stage 3.',
      super: 'Spectral',
      heads: [['Blue,', 'green, SWIR'], ['Red, NIR,', 'NDBI, albedo'], ['NDVI,', 'NDWI'], ['Morphology'], ['Shadows'], ['Weather']],
      target: ['Training', 'target'],
      targetNote: 'thermal-aware',
      groups: [
        { name: 'Adding groups', rows: [
          [['Stage 1'], [1, 1, 1, 0, 0, 0]],
          [['Stage 2'], [1, 1, 1, 1, 0, 0]],
          [['Stage 3'], [1, 1, 1, 1, 1, 0]],
          [['Stage 4'], [1, 1, 1, 1, 1, 1]],
          [['Stage 5'], [1, 1, 1, 1, 1, 1], true],
        ] },
        { name: 'Leaving one group out', rows: [
          [['without morphology'], [1, 1, 1, 0, 1, 1]],
          [['without shadows'], [1, 1, 1, 1, 0, 1]],
          [['without NDVI', 'and NDWI'], [1, 1, 0, 1, 1, 1]],
          [['without red, NIR', 'and indices'], [1, 0, 0, 1, 1, 1]],
        ] },
      ],
      net: 'U-Net', netSub: ['the same in', 'every run'],
      note: 'Without weather is the same as stage 3.',
    },
  }
  // column centres follow the 12 px header widths; the target column and the U-Net box sit right of them
  const cx = [203, 289, 355, 417, 490, 549], tgtX = 634, lineX0 = 690, boxX = 710, boxW = 126
  const rowH = 32, cellS = 18, firstTop = 80
  for (const [lang, t] of Object.entries(L)) {
    const p = []
    // headers bottom-align on one baseline, so one- and two-line heads share their last line
    const head = (x, lines, base = 53) => lines.map((l, i) =>
      `<text class="fig-hd" x="${x}" y="${base - (lines.length - 1 - i) * 15}" text-anchor="middle">${esc(l)}</text>`)
    p.push(...head((cx[0] + cx[2]) / 2, [t.super], 16))
    t.heads.forEach((lines, i) => p.push(...head(cx[i], lines)))
    p.push(...head(tgtX, t.target))
    let y = firstTop
    t.groups.forEach((group, gi) => {
      if (gi > 0) y += 34
      p.push(`<text class="fig-hd" x="8" y="${y - 8}" text-anchor="start">${esc(group.name)}</text>`)
      for (const [lines, on, thermal] of group.rows) {
        p.push(label(8, y + rowH / 2, lines, 'fig-t', 15, 'start'))
        on.forEach((filled, i) => {
          const cls = filled ? 'fig-cell' : 'fig-box-quiet'
          p.push(`<rect class="${cls}" x="${cx[i] - cellS / 2}" y="${y + 7}" width="${cellS}" height="${cellS}" rx="3"/>`)
        })
        if (thermal) p.push(`<text class="fig-t-s" x="${tgtX}" y="${y + 20}" text-anchor="middle">${esc(t.targetNote)}</text>`)
        p.push(`<path class="fig-ln" d="M${lineX0} ${y + rowH / 2}H${boxX}"/>`)
        y += rowH
      }
    })
    const bcy = (firstTop + y) / 2, bcx = boxX + boxW / 2
    p.push(box(boxX, firstTop, boxW, y - firstTop, 'fig-focus'))
    p.push(`<text class="fig-t-on" x="${bcx}" y="${bcy - 13}" text-anchor="middle">${esc(t.net)}</text>`)
    p.push(label(bcx, bcy + 11, t.netSub, 'fig-t-on-s', 15))
    p.push(`<text class="fig-t-s" x="8" y="${y + 20}">${esc(t.note)}</text>`)
    write(`berlin-lst-downscaling/ablation.${lang}.svg`, svg({ id: 'fig-lst-ablation', w: 840, h: 430, title: t.title, desc: t.desc, body: p.join('\n  ') }))
  }
}

// ======================= urban-tree-transfer/spatial-blocks =======================
{
  const L = {
    de: {
      title: 'Zufällige Aufteilung gegen räumliche Blöcke',
      desc: 'Zwei Felder nebeneinander, jedes mit zehn mal sechs Baumpunkten auf einem feinen Raster. Im linken Feld Zufällige Aufteilung sind die Punkte einzeln und gemischt Training oder Test, etwa jeder fünfte ist Test. Im rechten Feld Räumliche Blöcke, 1200 m teilen dickere Linien das Feld in fünf mal drei Blöcke zu je zwei mal zwei Bäumen. Ganze Blöcke sind Training oder Test; drei Testblöcke sind akzentfarben hinterlegt und ihre Punkte nur umrandet. Unter dem linken Feld steht: Nachbarbäume landen in Training und Test, das Ergebnis wirkt zu gut. Unter dem rechten: Ganze Blöcke sind Training oder Test, der Test misst echte Übertragung. Unten eine Legende: gefüllter Punkt Training, offener Punkt Test. Hervorgehoben sind die drei Testblöcke.',
      heads: ['Zufällige Aufteilung', 'Räumliche Blöcke, 1200 m'],
      notes: [['Nachbarbäume landen in Training und', 'Test: das Ergebnis wirkt zu gut'], ['Ganze Blöcke sind Training oder Test:', 'der Test misst echte Übertragung']],
      legend: ['Training', 'Test'],
    },
    en: {
      title: 'Random split versus spatial blocks',
      desc: 'Two fields side by side, each with ten by six tree dots on a faint grid. In the left field, random split, the dots are training or test one by one in a mixed pattern; about one in five is test. In the right field, spatial blocks, 1200 m, thicker lines divide the field into five by three blocks of two by two trees. Whole blocks are training or test; three test blocks have an accent background and their dots are outlines only. Below the left field: neighbouring trees end up in training and test, the score looks too good. Below the right: whole blocks are training or test, the test measures real transfer. At the bottom a legend: filled dot training, open dot test. The three test blocks are highlighted.',
      heads: ['Random split', 'Spatial blocks, 1200 m'],
      notes: [['Neighbouring trees end up in training', 'and test: the score looks too good'], ['Whole blocks are training or test:', 'the test measures real transfer']],
      legend: ['Training', 'Test'],
    },
  }
  const W = 240, H = 144, pitch = 24, off = (i, j) => [((i * 13 + j * 7) % 11) - 5, ((i * 5 + j * 17) % 11) - 5]
  const grid = (gx, gy) => {
    let d = ''
    for (let i = 0; i <= 10; i++) d += `M${gx + i * pitch} ${gy}V${gy + H}`
    for (let j = 0; j <= 6; j++) d += `M${gx} ${gy + j * pitch}H${gx + W}`
    return `<path class="fig-grid" d="${d}"/>`
  }
  const blocks = (gx, gy) => {
    let d = ''
    for (let i = 1; i < 5; i++) d += `M${gx + i * 48} ${gy}V${gy + H}`
    for (let j = 1; j < 3; j++) d += `M${gx} ${gy + j * 48}H${gx + W}`
    return `<path class="fig-ln" d="${d}"/>`
  }
  const dot = (gx, gy, i, j, cls) => {
    const [dx, dy] = off(i, j)
    return `<circle class="${cls}" cx="${r1(gx + 12 + i * pitch + dx)}" cy="${r1(gy + 12 + j * pitch + dy)}" r="5"/>`
  }
  const gx = [80, 520], gy = 28
  const tests = [[0, 0], [2, 1], [4, 2]]
  for (const [lang, t] of Object.entries(L)) {
    const p = []
    p.push(`<text class="fig-hd" x="${gx[0]}" y="14">${esc(t.heads[0])}</text>`)
    p.push(`<text class="fig-hd" x="${gx[1]}" y="14">${esc(t.heads[1])}</text>`)
    p.push(grid(gx[0], gy))
    for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) p.push(dot(gx[0], gy, i, j, (i + 2 * j) % 5 === 0 ? 'fig-dot-open' : 'fig-bar'))
    p.push(grid(gx[1], gy))
    p.push(blocks(gx[1], gy))
    for (const [bx, by] of tests) p.push(`<rect class="fig-focus" x="${gx[1] + bx * 48}" y="${gy + by * 48}" width="48" height="48" rx="6"/>`)
    for (let j = 0; j < 6; j++) {
      for (let i = 0; i < 10; i++) {
        const isTest = tests.some(([bx, by]) => Math.floor(i / 2) === bx && Math.floor(j / 2) === by)
        p.push(dot(gx[1], gy, i, j, isTest ? 'fig-dot-on' : 'fig-bar'))
      }
    }
    p.push(label(gx[0] + W / 2, 200, t.notes[0], 'fig-t-s', 16))
    p.push(label(gx[1] + W / 2, 200, t.notes[1], 'fig-t-s', 16))
    p.push(`<circle class="fig-bar" cx="382" cy="248" r="5"/>`)
    p.push(`<text class="fig-t-s" x="394" y="252">${esc(t.legend[0])}</text>`)
    p.push(`<circle class="fig-dot-open" cx="472" cy="248" r="5"/>`)
    p.push(`<text class="fig-t-s" x="484" y="252">${esc(t.legend[1])}</text>`)
    write(`urban-tree-transfer/spatial-blocks.${lang}.svg`, svg({ id: 'fig-utt-blocks', w: 840, h: 270, title: t.title, desc: t.desc, body: p.join('\n  ') }))
  }
}

// ======================= urban-tree-transfer/transfer =======================
{
  const L = {
    de: {
      title: 'Leipzig: Ergebnis nach Anteil lokaler Daten',
      desc: 'Liniendiagramm: gewichteter F1 des Berlin-Modells in Leipzig, nachtrainiert mit 0, 10, 25, 50 und 100 Prozent der Leipziger Trainingsdaten; die fünf Stufen stehen in gleichem Abstand. Werte: ohne Leipziger Daten (Zero-Shot) 0,38, bei 10 Prozent 0,50, bei 25 Prozent 0,57, bei 50 Prozent 0,66, bei 100 Prozent 0,77. Zwei gestrichelte Vergleichslinien: ein Modell nur mit Leipziger Daten, von Grund auf trainiert, 0,79, und das Berlin-Modell im Berliner Test, 0,75. Hervorgehoben ist die Linie des nachtrainierten Berlin-Modells.',
      xTitle: 'Anteil Leipziger Trainingsdaten', yTitle: 'Gewichteter F1',
      xTicks: ['0 %', '10 %', '25 %', '50 %', '100 %'], yTicks: ['0,3', '0,4', '0,5', '0,6', '0,7', '0,8'],
      zero: 'Zero-Shot', series: ['Berlin-Modell,', 'in Leipzig nachtrainiert'],
      refs: ['Nur Leipzig, von Grund auf: 0,79', 'Berlin-Modell im Berliner Test: 0,75'],
      vals: ['0,38', '0,50', '0,57', '0,66', '0,77'],
    },
    en: {
      title: 'Leipzig: score by share of local data',
      desc: 'Line chart: weighted F1 of the Berlin model in Leipzig, fine-tuned with 0, 10, 25, 50 and 100 percent of the Leipzig training data; the five steps are evenly spaced. Values: without Leipzig data (zero-shot) 0.38, at 10 percent 0.50, at 25 percent 0.57, at 50 percent 0.66, at 100 percent 0.77. Two dashed reference lines: a model trained from scratch on Leipzig data only, 0.79, and the Berlin model on the Berlin test set, 0.75. The line of the fine-tuned Berlin model is highlighted.',
      xTitle: 'Share of Leipzig training data', yTitle: 'Weighted F1',
      xTicks: ['0 %', '10 %', '25 %', '50 %', '100 %'], yTicks: ['0.3', '0.4', '0.5', '0.6', '0.7', '0.8'],
      zero: 'zero-shot', series: ['Berlin model,', 'fine-tuned in Leipzig'],
      refs: ['Leipzig only, from scratch: 0.79', 'Berlin model on the Berlin test: 0.75'],
      vals: ['0.38', '0.50', '0.57', '0.66', '0.77'],
    },
  }
  for (const [lang, t] of Object.entries(L)) {
    // Evenly spaced steps: the five shares are the experiment's settings, not a continuous scale.
    const x0 = 64, xr = 784, yt = 16, yb = 292
    const xs = [116, 276, 436, 596, 736]
    const Y = (v) => yb - ((v - 0.3) / 0.55) * (yb - yt)
    const vs = [0.38, 0.5, 0.57, 0.66, 0.77]
    const p = []
    for (let i = 1; i < 6; i++) p.push(`<path class="fig-grid" d="M${x0} ${r1(Y(0.3 + i * 0.1))}H${xr}"/>`)
    p.push(`<path class="fig-ln fig-dash" d="M${x0} ${r1(Y(0.79))}H${xr}"/>`)
    p.push(`<path class="fig-ln fig-dash" d="M${x0} ${r1(Y(0.75))}H${xr}"/>`)
    p.push(`<path class="fig-base" d="M${x0} ${yb}H${xr}"/>`)
    t.yTicks.forEach((tick, i) => p.push(`<text class="fig-num-s" x="${x0 - 10}" y="${r1(Y(0.3 + i * 0.1) + 4)}" text-anchor="end">${tick}</text>`))
    t.xTicks.forEach((tick, i) => p.push(`<text class="fig-num-s" x="${xs[i]}" y="${yb + 20}" text-anchor="middle">${tick}</text>`))
    p.push(`<text class="fig-t-s" x="${(xs[0] + xs[4]) / 2}" y="${yb + 44}" text-anchor="middle">${esc(t.xTitle)}</text>`)
    p.push(`<text class="fig-t-s" x="16" y="${r1(Y(0.55))}" text-anchor="middle" transform="rotate(-90 16 ${r1(Y(0.55))})">${esc(t.yTitle)}</text>`)
    // Reference labels sit at the left, where the series is still far below them.
    p.push(`<text class="fig-t-sm" x="${x0 + 8}" y="${r1(Y(0.79) - 7)}">${esc(t.refs[0])}</text>`)
    p.push(`<text class="fig-t-sm" x="${x0 + 8}" y="${r1(Y(0.75) + 16)}">${esc(t.refs[1])}</text>`)
    p.push(`<path class="fig-ln-acc" d="${xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x} ${r1(Y(vs[i]))}`).join('')}"/>`)
    xs.forEach((x, i) => {
      p.push(`<circle class="fig-bar-acc" cx="${x}" cy="${r1(Y(vs[i]))}" r="4.5"/>`)
      if (i < 4) p.push(`<text class="fig-num-s" x="${x}" y="${r1(Y(vs[i]) - 12)}" text-anchor="middle">${t.vals[i]}</text>`)
    })
    // The last value sits right of its point, between the two dashed lines.
    p.push(`<text class="fig-num-s" x="${xs[4] + 12}" y="${r1(Y(vs[4]) + 4)}">${t.vals[4]}</text>`)
    p.push(`<text class="fig-t-s" x="${xs[0]}" y="${r1(Y(vs[0]) + 22)}" text-anchor="middle">${esc(t.zero)}</text>`)
    p.push(label(xs[3] + 6, Y(vs[3]) + 34, t.series, 'fig-t-sm', 15, 'start'))
    write(`urban-tree-transfer/transfer.${lang}.svg`, svg({ id: 'fig-utt-transfer', w: 840, h: 348, title: t.title, desc: t.desc, body: p.join('\n  ') }))
  }
}

// ======================= social-studio/workflow =======================
{
  const L = {
    de: {
      title: 'Der Ablauf in Social Studio',
      desc: 'Vier Kästen von links nach rechts: Redaktionsplan, Content-Pipeline, Multi-Channel-Publishing, Analytics. Unter dem Publishing stehen die Plattformen Instagram, Facebook, YouTube und TikTok. Ein Pfeil führt von Analytics unten zurück zum Redaktionsplan, beschriftet: Kennzahlen für die nächste Planung. Hervorgehoben ist die Content-Pipeline.',
      stages: [['Redaktionsplan'], ['Content-Pipeline'], ['Multi-Channel-', 'Publishing'], ['Analytics']],
      back: 'Kennzahlen für die nächste Planung',
    },
    en: {
      title: 'The workflow in Social Studio',
      desc: 'Four boxes from left to right: editorial plan, content pipeline, multi-channel publishing, analytics. Below publishing are the platforms Instagram, Facebook, YouTube and TikTok. An arrow leads from analytics back to the editorial plan, labelled: metrics for the next plan. The content pipeline is highlighted.',
      stages: [['Editorial plan'], ['Content pipeline'], ['Multi-channel', 'publishing'], ['Analytics']],
      back: 'Metrics for the next plan',
    },
  }
  for (const [lang, t] of Object.entries(L)) {
    const p = [], w = 174, xs = [0, 222, 444, 666], cy = 36
    t.stages.forEach((lines, i) => {
      p.push(box(xs[i], 4, w, 64, i === 1 ? 'fig-focus' : 'fig-box'))
      p.push(label(xs[i] + w / 2, cy, lines, i === 1 ? 'fig-t-on' : 'fig-t'))
      if (i < 3) p.push(arrow(xs[i] + w, xs[i + 1], cy))
    })
    p.push(`<path class="fig-ln" d="M531 71V93"/>`)
    p.push(box(444, 94, w, 56, 'fig-box-quiet'))
    p.push(label(531, 122, ['Instagram · Facebook', 'YouTube · TikTok'], 'fig-t-sm', 18))
    p.push(`<path class="fig-ln" d="M753 71V188H87V79"/>`)
    p.push(`<path class="fig-head-muted" d="M87 72l-4.5 7h9z"/>`)
    p.push(`<text class="fig-t-s" x="265" y="180" text-anchor="middle">${esc(t.back)}</text>`)
    write(`social-studio/workflow.${lang}.svg`, svg({ id: 'fig-sst-flow', w: 840, h: 196, title: t.title, desc: t.desc, body: p.join('\n  ') }))
  }
}

// ======================= social-studio/human-loop =======================
{
  const L = {
    de: {
      title: 'Aufteilung zwischen Mensch und Automatisierung',
      desc: 'Zwei Reihen. Oben, hervorgehoben, unsere Arbeit: Formate und Bildsprache, Feedback am Beitrag, redaktionelle Entscheidung. Unten die automatisierten Schritte: Planung, Produktion, Veröffentlichung, Auswertung. Formate und Bildsprache gehen in die Planung ein, das Feedback geht in die Produktion und kommt von dort, die Auswertung führt zur redaktionellen Entscheidung.',
      rows: ['Wir', 'Automatisiert'],
      us: [['Formate und', 'Bildsprache'], ['Feedback', 'am Beitrag'], ['Redaktionelle', 'Entscheidung']],
      auto: ['Planung', 'Produktion', 'Veröffentlichung', 'Auswertung'],
    },
    en: {
      title: 'Division of work between people and automation',
      desc: 'Two rows. On top, highlighted, our work: formats and visual language, feedback on the post, editorial decision. Below, the automated steps: planning, production, publishing, analysis. Formats and visual language go into planning, feedback goes to production and back, the analysis leads to the editorial decision.',
      rows: ['Us', 'Automated'],
      us: [['Formats and', 'visual language'], ['Feedback', 'on the post'], ['Editorial', 'decision']],
      auto: ['Planning', 'Production', 'Publishing', 'Analysis'],
    },
  }
  for (const [lang, t] of Object.entries(L)) {
    const p = [], w = 144, xs = [108, 304, 500, 696], top = 4, low = 124, h = 56
    p.push(label(0, top + h / 2, [t.rows[0]], 'fig-t-b', 18, 'start'))
    p.push(label(0, low + h / 2, [t.rows[1]], 'fig-t-b', 18, 'start'))
    ;[0, 1, 3].forEach((col, i) => {
      p.push(box(xs[col], top, w, h, 'fig-focus'))
      p.push(label(xs[col] + w / 2, top + h / 2, t.us[i], 'fig-t-on'))
    })
    t.auto.forEach((name, i) => {
      p.push(box(xs[i], low, w, h))
      p.push(label(xs[i] + w / 2, low + h / 2, [name]))
      if (i < 3) p.push(arrow(xs[i] + w, xs[i + 1], low + h / 2))
    })
    const down = (x) => `<path class="fig-ln" d="M${x} ${top + h + 3}V${low - 10}"/>\n  <path class="fig-head" d="M${x} ${low - 3}l-4.5 -7h9z"/>`
    const up = (x) => `<path class="fig-ln" d="M${x} ${low - 3}V${top + h + 10}"/>\n  <path class="fig-head" d="M${x} ${top + h + 3}l-4.5 7h9z"/>`
    p.push(down(180), up(362), down(390), up(768))
    write(`social-studio/human-loop.${lang}.svg`, svg({ id: 'fig-sst-human', w: 840, h: 184, title: t.title, desc: t.desc, body: p.join('\n  ') }))
  }
}

// ======================= covers (wordless) =======================
const cover = (body) => `<svg class="figure-svg fig-cover" width="1600" height="900" viewBox="0 0 1600 900" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  ${body.trim()}
</svg>
`
{ // tourengenie: accent bg, a plain grid, two tours and one dashed ghost tour, stops, depot
  write('tourengenie/cover.svg', cover(`<rect class="fig-cover-acc" width="1600" height="900"/>
  <path class="fig-cover-hair" d="M100 0V900M200 0V900M300 0V900M400 0V900M500 0V900M600 0V900M700 0V900M800 0V900M900 0V900M1000 0V900M1100 0V900M1200 0V900M1300 0V900M1400 0V900M1500 0V900M0 100H1600M0 200H1600M0 300H1600M0 400H1600M0 500H1600M0 600H1600M0 700H1600M0 800H1600"/>
  <path class="fig-ink-thin" d="M800 470L560 560L330 600L300 760L560 780L800 470"/>
  <path class="fig-ink fig-draw" pathLength="1" d="M800 470L560 380L430 250L620 160L900 210L1010 330L800 470"/>
  <path class="fig-ink fig-draw" pathLength="1" d="M800 470L1040 560L1240 500L1330 680L1080 760L880 690L800 470"/>
  <circle class="fig-stop" cx="560" cy="380" r="17"/>
  <circle class="fig-stop" cx="430" cy="250" r="17"/>
  <circle class="fig-stop" cx="620" cy="160" r="17"/>
  <circle class="fig-stop" cx="900" cy="210" r="17"/>
  <circle class="fig-stop" cx="1010" cy="330" r="17"/>
  <circle class="fig-stop" cx="1040" cy="560" r="17"/>
  <circle class="fig-stop" cx="1240" cy="500" r="17"/>
  <circle class="fig-stop" cx="1330" cy="680" r="17"/>
  <circle class="fig-stop" cx="1080" cy="760" r="17"/>
  <circle class="fig-stop" cx="880" cy="690" r="17"/>
  <circle class="fig-stop" cx="560" cy="560" r="17"/>
  <circle class="fig-stop" cx="330" cy="600" r="17"/>
  <circle class="fig-stop" cx="300" cy="760" r="17"/>
  <circle class="fig-stop" cx="560" cy="780" r="17"/>
  <rect class="fig-ink-fill" x="774" y="444" width="52" height="52" rx="6"/>`))
}
{ // urban-tree-transfer: one field of trees, its partner shifted, a third of them open, one accent path between
  const p = ['<rect class="fig-cover-bg" width="1600" height="900"/>']
  let grid = ''
  for (let x = 100; x < 1600; x += 100) grid += `M${x} 0V900`
  for (let y = 100; y < 900; y += 100) grid += `M0 ${y}H1600`
  p.push(`<path class="fig-cover-hair-t" d="${grid}"/>`)
  const tones = ['fig-bar', 'fig-dot', 'fig-bar-acc']
  for (const shift of [0, 800]) {
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 5; j++) {
        const dx = ((i * 37 + j * 17) % 41) - 20
        const dy = ((i * 23 + j * 29) % 41) - 20
        const ring = shift > 0 && (i + j) % 3 === 0
        const cls = ring ? 'fig-cover-ring' : tones[(i * 2 + j) % 3]
        p.push(`<circle class="${cls}" cx="${130 + shift + i * 90 + dx}" cy="${130 + j * 160 + dy}" r="22"/>`)
      }
    }
  }
  p.push(`<path class="fig-cover-flow fig-draw" pathLength="1" d="M700 600C760 600 760 330 905 330"/>`)
  write('urban-tree-transfer/cover.svg', cover(p.join('\n  ')))
}
{ // social-studio: a week of portrait posts on the calendar grid, some still open, one playing
  const p = ['<rect class="fig-cover-bg" width="1600" height="900"/>']
  let grid = ''
  for (let x = 100; x < 1600; x += 100) grid += `M${x} 0V900`
  for (let y = 100; y < 900; y += 100) grid += `M0 ${y}H1600`
  p.push(`<path class="fig-cover-hair-t" d="${grid}"/>`)
  const rows = ['bdb.brb', 'dbAbrrr', 'bbdrbrr']
  const tone = { b: 'fig-bar', d: 'fig-dot', A: 'fig-bar-acc', r: 'fig-cover-ring' }
  rows.forEach((row, j) => [...row].forEach((k, i) => {
    if (k !== '.') p.push(`<rect class="${tone[k]}" x="${140 + i * 200}" y="${80 + j * 260}" width="120" height="220" rx="14"/>`)
  }))
  p.push('<path class="fig-ink-fill" d="M582 420L632 450L582 480Z"/>')
  write('social-studio/cover.svg', cover(p.join('\n  ')))
}
