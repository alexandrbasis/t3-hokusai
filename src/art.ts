// A single SVG clock runs the sea, sky and seasons. No script runs in the theme.
export const modes = ['wave', 'spring', 'summer', 'autumn', 'winter'] as const
export type Mode = (typeof modes)[number]
const names = modes.slice(1)
const all = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join('')
const svgStart = '<svg xmlns="http://www.w3.org/2000/svg"'
const use = (id: string, x: number, y: number, r = 0, s = 1, c = '') =>
  `<use href="#${id}" transform="${[x || y ? `translate(${x} ${y})` : '', r ? `rotate(${r})` : '', s !== 1 ? `scale(${s})` : ''].filter(Boolean).join(' ')}"${c ? (/^#/.test(c) ? ' fill="' + c + '"' : ' class="' + c + '"') : ''}/>`
const group = (cls: string, body: string) => `<g class="${cls}">${body}</g>`

const twig = `<g id="tree">
<path fill="#533633" stroke="#352632" stroke-width="1.7" stroke-linejoin="round" d="M-9 169L25 147L39 145L72 122L109 116L148 94L168 95L214 75L248 74L279 61L252 71L218 71L227 54L250 39L271 18L247 37L222 53L212 71L167 88L147 86L106 105L79 108L99 80L119 67L125 47L147 25L121 45L113 62L92 78L67 109L42 114L24 128L-9 136Z"/>
<path fill="#745043" d="M-2 142L31 127L47 116L72 114L109 109L147 89L108 114L67 119L34 136L0 156Z"/>
<path fill="none" stroke="#402c33" stroke-width="2.6" stroke-linecap="round" d="M97 80L97 39L83 22M99 58L117 30M74 116L91 141L124 153L151 181M121 153L156 147L185 155M156 147L175 132M165 90L182 105L208 115L224 129M181 105L203 101M243 72L265 82L304 79L322 69M263 82L284 99M226 52L229 27L249 13M46 120L54 80L45 58M116 65L145 59L164 45M35 143L42 170L74 188"/>
<path fill="none" stroke="#ad7858" stroke-width="1.6" d="M0 150L28 136L44 121M78 114L108 109L134 96M170 91L205 77"/>
</g>`
const cherry = `<g id="bloom">
<path id="petal" d="M0 0Q-10-7-8-15Q-7-20-3-20L0-17L3-20Q9-20 9-13Q8-6 0 0Z" stroke="#a94c5c" stroke-width=".8"/>${[72, 144, 216, 288].map((r) => `<use href="#petal" transform="rotate(${r})"/>`).join('')}
<circle r="5" fill="#d56670"/> <path d="M-8 1L8-1M0-8V8M-6-5L6 5M-5 5L5-6" stroke="#ab4654" stroke-width=".9"/><path d="M-8 1H-7M8-1H9M0-8H1M0 8H1M-6-5H-5M6 5H7M-5 5H-4M5-6H6" stroke="#efb046" stroke-width="2.7" stroke-linecap="round"/>
</g>
<g id="bud"><path d="M-3 8Q-15-4-1-12Q9-10 6 2L2 9Z" fill="#e88895" stroke="#9b4451"/><path d="M-6 4L0 8L6 3L2 12L-4 12Z" fill="#883f40"/></g>
<g id="sprig">${use('bud', 24, -18, 49, 0.82)}${use('bloom', 12, 9, 13, 0.82, '#f3b4bb')}${use('bloom', -16, 9, 28, 0.7, '#fff0dd')}${use('bloom', -4, -11, -18, 0.92, '#ffd9d5')}</g>`
const green = `<g id="leaf"><path stroke="#203e39" stroke-width="1.3" d="M0 0Q-13-15 2-38Q20-12 0 0Z"/><path stroke="#cabb78" stroke-width="1" fill="none" d="M0 0L2-32M1-10L-4-19M1-15L6-21"/></g><g id="lush">${use('leaf', 0, 0, -67, 0.94, '#447052')}${use('leaf', 0, 0, -17, 1.11, '#78925a')}${use('leaf', 0, 0, 39, 1, '#43694f')}${use('leaf', 0, 0, 115, 0.67, '#94a361')}</g>`
const maple = `<g id="maple"><path d="M-1 8L-19 14L-14 7L-27 0L-13-1L-17-5L-10-4L-16-22L-9-15L-9-20L-4-10L0-33L4-10L10-22L10-16L18-22L12-5L19-7L15-2L28-2L15 7L19 13L2 8Z" stroke="#953e27" stroke-width=".9"/><path d="M0 16V-25M-13-16L0 6L14-16M-20 2L0 6L21 1" stroke="#873624" stroke-width="1.3" fill="none"/></g>
<g id="leaves">${use('maple', -13, 8, -51, 0.8, '#c14825')}${use('maple', 21, 1, 43, 0.78, '#eda23d')}${use('maple', 0, -2, 10, 0.96, '#e8752e')}</g>`
const blossoms = [
  [49, 77, -15, 0.87],
  [91, 36, 7, 0.8],
  [119, 67, 15, 0.65],
  [154, 49, 16, 0.86],
  [98, 142, -28, 0.8],
  [147, 157, 20, 0.96],
  [174, 132, -7, 0.65],
  [210, 114, 95, 0.88],
  [227, 51, 8, 0.82],
  [249, 17, 37, 0.56],
  [272, 82, 37, 0.92],
  [309, 75, 39, 0.64],
  [46, 173, -57, 0.78],
]
const sprays = (id: string) => blossoms.map(([x, y, r, s]) => use(id, x, y, r, s)).join('')
const snowBranch = `<path stroke="#a3b7c4" stroke-width="1.5" fill="#f9f4e8" d="M-8 135Q-4 116 19 122Q24 106 38 110Q47 100 70 106Q82 96 103 100Q110 91 122 93Q135 72 151 80Q168 73 174 82L145 89L109 106L65 114L42 119L27 128Z"/><path stroke="#fff6e9" stroke-width="5" fill="none" stroke-linecap="round" d="M182 80L212 70L243 68M265 80L302 77M92 137L119 149L155 145M123 43L145 23"/>`
// The three canopies use the same branch tips. Place those only once in the
// cycling scene. Each instance turns on its own foliage inside the SVG.
const foliage = { spring: 'sprig', summer: 'lush', autumn: 'leaves' }
const crown = `<g id="tip">${Object.values(foliage)
  .map((k) => `<use href="#${k}" style="display:var(--${k},none)"/>`)
  .join('')}</g><g id="crown">${sprays('tip')}</g>`
const canopy = (contents: string) =>
  `<svg width="max(29%,41vh)" height="32%" viewBox="0 0 360 224" preserveAspectRatio="xMinYMin meet">${contents}</svg>`
const bough = (id: string, shared = false) => {
  const k = foliage[id as keyof typeof foliage]
  const leaves =
    id === 'winter' ? snowBranch : shared ? `<use href="#crown" style="--${k}:inline"/>` : sprays(k)
  return '<use href="#tree"/>' + leaves
}

const weatherDefs = `<path id="pink" fill="#ffd8d5" stroke="#bc5a6c" stroke-width=".85" d="M0 0Q-9 6-1 18L2 14L6 16Q10 5 0 0Z"/>
<pattern id="rainlines" patternUnits="userSpaceOnUse" width="154" height="160" patternTransform="skewX(-14)"><path stroke="#f6f4e6" stroke-width="1.4" stroke-linecap="round" d="M6 11v21m27 70v35m33-96v31m19-66v19m16 56v40m24-75v19m17 62v19"/></pattern>
<pattern id="flakes" patternUnits="userSpaceOnUse" width="275" height="266"><path d="M35 50h.1M157 44h.1M67 221h.1M249 136h.1M96 107h.1M167 174h.1" stroke="#fffcf2" stroke-width="5" stroke-linecap="round"/><path d="M17 102h.1M42 188h.1M89 16h.1M141 96h.1M209 213h.1M184 123h.1M238 64h.1M133 227h.1M205 15h.1M108 182h.1M44 127h.1" stroke="#fff" stroke-width="3" stroke-linecap="round"/></pattern>`
const weatherCss = `
.flurry{animation:flakes 13s linear infinite;opacity:.88}
@keyframes flakes{0%{transform:translate(0,0)}25%{transform:translate(32px,66.5px)}75%{transform:translate(-30px,199.5px)}100%{transform:translate(0,266px)}}
.shower{animation:drizzle .73s linear infinite;opacity:.39}
@keyframes drizzle{to{transform:translate(-39.89px,160px)}}
.fl{animation:sift var(--a) linear infinite}
@keyframes sift{0%{transform:translate(-25px,-65px) rotate(0)}24%{transform:translate(148px,206px) rotate(105deg)}47%{transform:translate(80px,465px) rotate(-35deg)}79%{transform:translate(201px,829px) rotate(158deg)}100%{transform:translate(160px,1060px) rotate(230deg)}}
`
const falling = (maples: boolean) =>
  all(maples ? 9 : 15, (i) => {
    const scale = maples ? [0.39, 0.56, 0.69][i % 3] : [0.6, 0.85, 1, 1.18][i % 4]
    const leaf = maples
      ? use('maple', 0, 0, i * 41, scale, ['#d04c21', '#e9802d', '#f2ae3c'][i % 3])
      : use('pink', 0, 0, i * 43, scale)
    return `<g class="fl" style="translate:${((i * 727 + 61) % 1610) - 107}px;--a:${18 + ((i * 5) % 11)}s -${(i * 7.3 + 2.1).toFixed(1)}s">${leaf}</g>`
  })
const fill = (name: string, cls: string) =>
  `<rect class="${cls}" x="-340" y="-350" width="2300" height="1500" fill="url(#${name})"/>`
function weather(id: string) {
  if (id === 'spring') return falling(false)
  if (id === 'autumn') return falling(true)
  if (id === 'summer')
    return (
      fill('rainlines', 'shower') +
      `<g transform="scale(.66)" opacity=".46"><rect class="shower" x="-300" y="-360" width="3100" height="2200" fill="url(#rainlines)" style="animation-duration:1.15s"/></g>`
    )
  return (
    fill('flakes', 'flurry') +
    `<g transform="scale(.6)" opacity=".72"><rect class="flurry" x="-310" y="-365" width="3100" height="2300" fill="url(#flakes)" style="animation-duration:18s;animation-delay:-7s"/></g>`
  )
}

const moods = {
  spring: ['#375d7b', '#bac4d1', '#f7d5bb', '#ffe8cb', '#152844', '#475277', '#774a62'],
  summer: ['#243f59', '#718e9e', '#bac6c1', '#d3d6c2', '#081628', '#223852', '#38586a'],
  autumn: ['#65435e', '#e68d63', '#ffd582', '#f0bc7d', '#241c3c', '#65435c', '#a55642'],
  winter: ['#496988', '#b4cbd9', '#e7ebea', '#e7f1ef', '#101932', '#294663', '#637d91'],
}
const light = (id: string) => {
  const [a, b, c, d, e, f, g] = moods[id]
  return `<linearGradient id="${id}Light" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".29" stop-color="${b}"/><stop offset=".48" stop-color="${c}"/><stop offset=".72" stop-color="${d}"/></linearGradient><linearGradient id="${id}Dark" x2="0" y2="1"><stop stop-color="${e}"/><stop offset=".35" stop-color="${f}"/><stop offset=".7" stop-color="${g}"/></linearGradient>`
}
const fade = `
.spring,.summer,.autumn,.winter{animation:year 480s linear infinite}
.summer{animation-delay:-360s}.autumn{animation-delay:-240s}.winter{animation-delay:-120s}
@keyframes year{0%,23%,100%{opacity:1;visibility:visible}25%,98%{opacity:0;visibility:hidden}}
`
// A common clock keeps weather, the branches and the sky in sync. Negative
// delays can also be applied in test renders to sample any part of the cycle.
export function art(base: string, mode: Mode) {
  const list = mode === 'wave' ? names : [mode]
  const show = (make: (id: string) => string) => list.map((n) => group(n, make(n))).join('')
  let defs = list.map(light).join('') + weatherDefs
  defs += twig
  if (list.includes('summer')) defs += green
  if (list.includes('spring')) defs += cherry
  if (list.includes('autumn')) defs += maple
  if (mode === 'wave') defs += crown
  const css =
    weatherCss +
    (mode === 'wave' ? fade : '') +
    `
 .daylight{opacity:.85}.nightlight{display:none}
 .summer .daylight{opacity:1}.spring .daylight{opacity:.64}
 .sunpass{animation:travelling 160s ease-in-out infinite alternate}
 @keyframes travelling{to{transform:translate(-58px,140px)}}
 .afterglow{fill:#ff9063;animation:evening 160s ease-in-out infinite alternate;opacity:0}
 @keyframes evening{to{opacity:.26}}
 @media(prefers-color-scheme:dark){
 .daylight{display:none}.nightlight{display:inline;opacity:.68}
 .afterglow{fill:#627aca}.sunpass{animation-direction:alternate-reverse}
 }
 `
  const sky = show(
    (n) =>
      `<rect class="daylight" width="1600" height="1000" fill="url(#${n}Light)"/><rect class="nightlight" width="1600" height="1000" fill="url(#${n}Dark)"/>`,
  )
  const sea = base
    .replace(
      /<rect width="1600" height="1000" fill="url\(#sky\)"\/>/,
      `$&${sky}<rect class="afterglow" width="1600" height="1000"/>`,
    )
    .replace(/<g class="sunpos">.*?<\/g>/, '<g class="sunpass">$&</g>')
    .replace('</style>', css + '</style>')
    .replace('</defs>', defs + '</defs>')
    .replace('</svg>', show(weather) + '</svg>')
  return `${svgStart}>${sea}${canopy(show((n) => bough(n, mode === 'wave')))}</svg>`
    .replace(/>\s+</g, '><')
    .replace(/\n\s*/g, '')
}

// Both scenes share the same viewBox and the same first frame. Only the
// standalone layer gets a clock. The print inherits the sea's coordinates.
export function sailboat(source: string) {
  const moored = source.replace(/^<svg[^>]*>|<\/svg>$/g, '')
  const bob = '@keyframes bob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(5px) rotate(3deg)}}'
  const motion = '.p>g{animation:bob 5s cubic-bezier(.3333,0,.6667,1) infinite}'
  const sailing = source.replace('</style>', bob + motion + '</style>')
  return { moored, sailing }
}

// Idle chats and reduced motion use the same print, without an animation clock.
export function still(mode: Mode, moored: string) {
  const id = mode === 'wave' ? 'spring' : mode
  const [a, b, c, d, e, f, g] = moods[id]
  const foliage = id === 'spring' ? cherry : id === 'summer' ? green : id === 'autumn' ? maple : ''
  return `${svgStart}><defs>${twig}${foliage}
 <linearGradient id="k" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".31" stop-color="${b}"/><stop offset=".54" stop-color="${c}"/></linearGradient>
 <pattern id="s" width="164" height="62" patternUnits="userSpaceOnUse"><path d="M0 8q20-8 41 0t41 0t41 0t41 0M0 34q41-11 82 0t82 0" stroke="#aac1cb" stroke-width="2" fill="none"/></pattern>
 <path id="bank" class="cloud" d="M0 0q5-26 40-18 28-31 55-4 31-46 64-1 33-22 52 6 31-6 39 17Q125 10 0 0" fill="#f8f0df" stroke="#ac967a"/>
 <g id="curl" fill="#224569" stroke="#132a44" stroke-width="2">
 <path d="M0 640c40-140 150-280 320-350 140-58 290-50 370 30 60 60 72 142 26 192-24 26-64 20-76-12-15-45-40-78-80-80-60 0-105 50-110 120-5 100 70 220 190 300 80 55 260 95 660 120v440H0Z"/>
 <path d="M630 475Q530 326 457 509Q418 655 638 839Q416 584 542 501Q587 433 630 475" fill="#417b9f" stroke="none"/>
 <path d="M0 640C40 500 150 360 320 290C460 232 610 240 690 320C810 440 680 604 640 500C692 573 786 398 636 326C439 196 119 406 0 640" fill="#f8f3e4"/>
 <path d="M54 597Q247 248 590 303M95 574Q290 273 556 323M138 565Q316 320 526 346M180 555Q310 391 498 376M220 550Q330 431 475 407M260 548Q344 467 450 448" fill="none" stroke="#739ab6" stroke-width="4"/>
 <path d="M369 274q-7-88 51-66q-26 2-24 61l30-5q6-86 46-57q-22 0-17 54l45-5q3-83 52-48q-29-4-27 50l57 10q23-60 49-22q-15-9-25 31l47 17q27-41 46-12q-19-6-29 24l34 32q32-29 48 5q-21-11-37 10l17 35q44-15 41 25q-10-16-38-9Q643 232 369 274Z" fill="#f6f0df"/>
 <path fill="#faf5e7" d="M399 269q-3-54 34-50l-9 46M461 258q1-44 36-44l-6 42M536 260q4-44 44-39l-15 44M613 278q24-40 49-19l-27 32M728 424q71-1 60 37-9-18-62-14v13q57 20 38 42-6-18-45-27l-5 13q50 24 16 53-1-22-29-37l-10 7q26 32-1 42l-14-37-15-5q0 34-26 20l14-29-10-17q-25 30-32 0l24-13C663 544 731 498 728 424"/>
 <path d="M405 183h.1M590 211h.1M667 242h.1M802 350h.1M773 320h.1M807 457h.1M756 550h.1M616 438h.1" stroke="#faf5e7" stroke-linecap="round" stroke-width="9"/>
 </g></defs>
 <style>@media(prefers-color-scheme:dark){stop{stop-color:${e}}stop:nth-child(2){stop-color:${f}}stop:last-child{stop-color:${g}}circle{fill:#f3e6c5}.cloud{fill:#314763;stroke:#4b6783}}
 @media(max-aspect-ratio:5/4){.east{transform:translateX(-275px)}}@media(max-aspect-ratio:4/5){.east{transform:translateX(-415px)}}@media(min-aspect-ratio:2/1){.east{transform:translateY(65px)}}</style>
 <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
 <rect width="1600" height="1000" fill="url(#k)"/>
 <use href="#bank" x="332" y="136"/>
 <g class="east"><circle cx="1395" cy="208" r="58" fill="#bf4331"/>
 <use href="#bank" x="877" y="324"/><use href="#bank" transform="translate(1103 298) scale(.7)"/>
 <path d="M1017 652Q1184 593 1268 438l18-8 14 6 16-8 18 6Q1440 617 1580 652Z" fill="#254767"/>
 <path d="M1224 508l44-70 18-8 14 6 16-8 18 6 45 80-19-14-7 15-10-13-6 18-10-22-10 29-8-30-11 17-7-12-11 21-12-27-11 17-10-14Z" fill="#f7f1e5"/></g>
 <path d="M0 640H1600V1000H0Z" fill="#285778"/><path d="M0 640H1600V1000H0Z" fill="url(#s)"/>
 ${moored}
 <use href="#curl" transform="translate(1200 670) scale(-.33 .33)"/><use href="#curl" transform="translate(-40 150) scale(.86)"/>
 <path d="M0 949q90 18 165-7t205 8t218-8t237 0t215 6t214-7t204 2t180 12v100H0Z" fill="#193958" stroke="#8aa7bb" stroke-width="2"/>
 </svg>${canopy(bough(id))}</svg>`
    .replace(/>\s+</g, '><')
    .replace(/\n\s*/g, '')
}
