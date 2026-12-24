import assert from 'node:assert/strict'
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { optimize } from 'svgo'
import { art } from './art.ts'
import { landscape, playback } from './playback.ts'
import { grain, waves } from './paper.ts'
import { packDrawing, packSheet } from './pack.ts'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')
const sheet = (name: string) => read('css/' + name + '.css')
const svg = (name: string) => read('assets/' + name + '.svg').trim()
const { light, dark } = JSON.parse(read('palette.json'))
const check = process.argv.includes('--check')

function compact(source: string) {
  return optimize(source, {
    plugins: [
      {
        name: 'convertPathData',
        params: { floatPrecision: 2, makeArcs: false, straightCurves: false },
      },
      { name: 'cleanupNumericValues', params: { floatPrecision: 3 } },
    ],
  }).data
}

function embed(source: string) {
  const encoded = source
    .replaceAll('%', '%25')
    .replaceAll('#', '%23')
    .replaceAll('"', "'")
    .replaceAll('\n', '')
    .replaceAll('</style>', '%3C/style>')
  return 'url("data:image/svg+xml,' + encoded + '")'
}
const drawing = (name: string) =>
  svg(name)
    .replace(/<!--.*?-->/g, '')
    .replace(/\n\s*/g, '')
const icon = (name: string) => embed(compact(drawing(name)))

// The submit icon changes from stop to queue or steer while a user types.
// A pending question can keep the stop icon visible. Pause in that case.
const working = [
  '[data-chat-composer-form] button>svg[viewBox="0 0 12 12"]>rect[width="8"][height="8"]',
  '[data-chat-composer-form] button[type=submit]>:is(.lucide-list-plus,.lucide-corner-up-right)',
  '[data-timeline-row-kind=working]',
  '[data-timeline-row-kind=work-live]',
].join(',')
const waiting = '[data-chat-composer-top-drawer],[data-v2-item-type=approval_request][role=group]'
const active = '[data-chat-canvas]:not([inert],[inert] *)'
const running = active + ':has(' + working + '):not(:has(' + waiting + '))'
// Each copy of the shared image needs both playback states. Flatten the
// conditions because CSS doesn't allow nesting :has() inside another :has().
function paneRunning(side: boolean) {
  const pane = active + (side ? ':is' : ':not') + '([data-side-chat-pane] *)'
  return `:root:has(${pane} :is(${working})):not(:has(${pane} :is(${waiting})))`
}

// Localized aria-label fragments distinguish remaining limits from used context.
const remaining = [
  '剩余',
  '残り',
  '% übrig',
  'Осталось',
  'pozostało',
  '% left',
  '% restant',
  '% restante',
  '% 남음',
  '% kvar',
].map((word) => '[aria-label*="' + word + '"]')
// T3 clamps the fill bar to 6px. Recover the actual width on a short track.
const floor = Array.from({ length: 18 }, (_, index) => {
  const value = index + 1
  return '&[style*="(' + value + '%,"]{width:' + value + '%!important}'
}).join('')

const boat = drawing('boat')
const cranes = drawing('cranes')
const canvas = sheet('canvas')
  .replace('HW_MAIN_RUNNING', paneRunning(false))
  .replace('HW_SIDE_RUNNING', paneRunning(true))
  .replaceAll('HW_RUNNING', running)
  .replaceAll('HW_AREA', '[data-workspace-area="conversation"]')
  .replace('HW_STORM', embed(packDrawing(playback(svg('storm')))))
const chrome = sheet('finish')
  .replace('HW_ICONS', sheet('project-icons').replace('HW_PROJECTS', icon('project-icons')))
  .replace('HW_MARK', embed(drawing('wave-mark')))
  .replace('HW_GRAIN', embed(grain))
  .replace('HW_WAVES', embed(waves))
  .replaceAll('HW_RUNNING', running)
const wood = sheet('trunk').replace('HW_TRUNK', embed(packDrawing(compact(drawing('trunk')))))
const meters = sheet('meters')
  .replace('HW_REMAINING', remaining.join(','))
  .replace('HW_FLOOR', floor)
  .replace('HW_RIPPLES', icon('ripples'))
  .replace('HW_SKIFF', icon('skiff'))
const ink = sheet('ink').replace('HW_STAMPS', icon('ink')).replace('HW_BRUSH', icon('brush'))
const toolbar = sheet('toolbar').replace('HW_PEN', icon('toolbar-pen'))
const common = chrome + wood + meters + ink + sheet('indigo') + toolbar
const ocean = svg('ocean')

for (const colors of [light, dark]) {
  for (const value of Object.values(colors)) assert.match(String(value), /^#[0-9a-f]{6}$/i)
}
if (!check) mkdirSync(new URL('../themes/', import.meta.url), { recursive: true })
function buildWave() {
  const name = 'Hokusai Wave'
  const artwork = packDrawing(landscape(art(ocean), boat, cranes))
  const scene = canvas.replace('HW_SEA', embed(artwork))
  const css = packSheet(scene + common)
  assert(css.length <= 100_000, name + ' exceeds the CSS limit')
  assert(
    !/HW_[A-Z]|@import|<script\b|javascript:|file:\/\//i.test(css),
    'Unexpected content in ' + name,
  )
  assert(css.includes('prefers-reduced-motion:no-preference') && css.includes(running))
  const images = [...css.matchAll(/url\("data:image\/svg\+xml,([^"]+)"\)/g)]
  assert.equal(images.length, 12, name + ' is missing artwork')
  assert.equal(images.filter(([, data]) => data.includes('@keyframes roll{')).length, 1)
  assert(artwork.includes('animation-play-state:var(--play,paused)!important'))
  assert(artwork.includes('@keyframes sail') && artwork.includes('@keyframes flight'))
  assert(artwork.includes('@keyframes year') && artwork.includes('animation:year 480s'))
  for (const season of ['spring', 'summer', 'autumn', 'winter']) {
    assert(artwork.includes(`class="${season}"`), 'Missing season: ' + season)
  }
  const outside = css.replace(/url\("data:image\/svg\+xml,[^"]+"\)/g, '')
  assert(!/url\(/i.test(outside), 'Unexpected CSS URL in ' + name)
  for (const [, data] of images) {
    const image = decodeURIComponent(data)
    assert(image.startsWith('<svg') && image.endsWith('</svg>'))
    assert(!/url\((?!#)/i.test(image), 'Unexpected SVG URL in ' + name)
    assert(!/href\s*=\s*["'](?!#)|<foreignObject|<script|\son\w+\s*=/i.test(image))
  }
  const theme = {
    version: 1,
    name,
    appearance: 'light',
    canvas: light.canvas,
    accent: light.accent,
    colors: light,
    variants: { dark },
    css,
  }
  const path = '../themes/hokusai-wave.json'
  const json = JSON.stringify(theme, null, 2) + '\n'
  if (check) assert(read(path) === json, name + ' is out of date. Run npm run build.')
  else writeFileSync(new URL(path, import.meta.url), json)
  console.log(name, css.length, 'CSS characters')
}

buildWave()
if (check) {
  const themes = readdirSync(new URL('../themes/', import.meta.url))
  assert.deepEqual(themes.filter((file) => file.endsWith('.json')), ['hokusai-wave.json'])
}
