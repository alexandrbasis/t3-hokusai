import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { optimize } from 'svgo'
import { art, modes, sailboat, still } from './art.ts'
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
const running =
  '[data-chat-canvas]:not([inert],[inert] *):has(' + working + '):not(:has(' + waiting + '))'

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

const boat = sailboat(drawing('boat'))
assert(boat.sailing.includes('@keyframes bob') && !boat.moored.includes('@keyframes'))
const canvas = sheet('canvas')
  .replaceAll('HW_RUNNING', running)
  .replaceAll('HW_AREA', '[data-workspace-area="conversation"]')
  .replace('HW_BOAT', embed(boat.sailing))
  .replace('HW_CRANES', embed(svg('cranes')))
  .replace('HW_STORM', embed(svg('storm')))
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
for (const mode of modes) {
  const scene = canvas
    .replace('HW_SEA', embed(packDrawing(art(ocean, mode))))
    .replace('HW_STILL', embed(packDrawing(compact(still(mode, boat.moored)))))
  const css = packSheet(scene + common)
  assert(css.length <= 100_000, mode + ' exceeds the CSS limit')
  assert(
    !/HW_[A-Z]|@import|<script\b|javascript:|file:\/\//i.test(css),
    'Unexpected content in ' + mode,
  )
  assert(css.includes('prefers-reduced-motion:no-preference') && css.includes(running))
  const images = [...css.matchAll(/url\("data:image\/svg\+xml,([^"]+)"\)/g)]
  assert.equal(images.length, 15, mode + ' is missing artwork')
  const outside = css.replace(/url\("data:image\/svg\+xml,[^"]+"\)/g, '')
  assert(!/url\(/i.test(outside), 'Unexpected CSS URL in ' + mode)
  for (const [, data] of images) {
    const image = decodeURIComponent(data)
    assert(image.startsWith('<svg') && image.endsWith('</svg>'))
    assert(!/url\((?!#)/i.test(image), 'Unexpected SVG URL in ' + mode)
    assert(!/href\s*=\s*["'](?!#)|<foreignObject|<script|\son\w+\s*=/i.test(image))
  }
  const name = 'Hokusai ' + mode[0].toUpperCase() + mode.slice(1)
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
  const path = '../themes/hokusai-' + mode + '.json'
  const json = JSON.stringify(theme, null, 2) + '\n'
  if (check) assert(read(path) === json, name + ' is out of date. Run npm run build.')
  else writeFileSync(new URL(path, import.meta.url), json)
  console.log(name, css.length, 'CSS characters')
}
