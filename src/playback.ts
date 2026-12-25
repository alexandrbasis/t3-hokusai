import assert from 'node:assert/strict'

// A CSS background is a separate SVG document. It cannot inherit the host's
// animation-play-state. Keep the URL mounted and send the state in the few
// pixels of the image that extend past the clipped right and bottom edges.
// The inner viewport, including its responsive breakpoints, never moves.
//
// canvas.css rounds the width up to 4px and the height up to 8px, then adds
// 1 or 3px for each clock. A side pane adds another 4px to the height.
const width = 'round(down,100vw,4px)'
const height = 'round(down,100vh,8px)'
const playing = (axis: 'width' | 'height', step: number) => {
  const size = axis === 'width' ? '100vw' : '100vh'
  return `@media(min-${axis}:calc(round(down,${size},${step}px) + ${step / 2}px))`
}

// Chromium shares a given image URL across panes. Both paint the same clock
// signals, but each shows its own instance. Skip painting the hidden copy
// without restarting its animations. Opacity also covers descendants that
// set visibility:visible during season changes. On resume, give the SVG
// timeline a tick to wake up before changing play state, or it counts idle time.
const clocks = `
 *{animation-play-state:var(--play,paused)!important}
 .primary,.secondary{--play:paused}
 ${playing('width', 4)}{.primary{--play:running;transition:--play 20ms allow-discrete}}
 ${playing('height', 4)}{.secondary{--play:running;transition:--play 20ms allow-discrete}}
 .secondary{visibility:hidden;opacity:0}
 ${playing('height', 8)}{.primary{visibility:hidden;opacity:0}.secondary{visibility:visible;opacity:1}}
`

export function playback(layers: string) {
  // Keep shared definitions outside the instances. Animations belong to the
  // visible objects that reference them, including the rain and snow patterns.
  let styles = ''
  let defs = ''
  const body = layers
    .replaceAll(' xmlns="http://www.w3.org/2000/svg"', '')
    .replace(/<style>(.*?)<\/style>/gs, (_, css) => {
      styles += css
      return ''
    })
    .replace(/<defs>(.*?)<\/defs>/gs, (_, shapes) => {
      defs += shapes
      return ''
    })
    .replace('max(29%,41vh)', `max(29%,.41 * ${height})`)
  styles = styles
    .replace(/(\d+\/\d+)>=aspect-ratio/g, 'max-aspect-ratio:$1')
    .replace(/(min|max)-aspect-ratio:\s*(\d+\/\d+)/g, (_, limit, ratio) =>
      `${limit}-width:calc(mod(100vw,4px) + ${height} * ${ratio})`,
    )
  const svg = `<svg xmlns="http://www.w3.org/2000/svg">
    <style>${styles}${clocks}</style>
    <defs>${defs}<g id="scene">${body}</g></defs>
    <svg width="${width}" height="${height}">
      <use class="primary" href="#scene"/><use class="secondary" href="#scene"/>
    </svg>
  </svg>`.replace(/\n\s*/g, '')
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])
  assert.equal(ids.length, new Set(ids).size, 'Duplicate drawing ID')
  return svg
}

// Keep the boat and cranes on the same clock as the waves and seasons.
// The flock takes 18 seconds to cross the scene, once per two minutes of work.
export function landscape(art: string, boat: string, cranes: string) {
  const birds = cranes.replace('<svg ', `<svg width="30%" height="calc(.196154 * ${width})" `)
  const motion = `<style>
    .sail{animation:sail 92s linear infinite}
    @keyframes sail{0%,100%{transform:translateX(0)}20%{transform:translateX(6%)}70%{transform:translateX(-9%)}}
    .p>g{animation:bob 5s cubic-bezier(.3333,0,.6667,1) infinite}
    @keyframes bob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(5px) rotate(3deg)}}
    .flight{animation:flight 120s ease-in-out infinite}
    @keyframes flight{
      0%{transform:translate(-33.6%,calc(9% - .017654 * ${width}))}
      15%,100%{transform:translate(103.6%,calc(1% - .001962 * ${width}))}
    }
  </style>`
  return playback(art + motion + `<g class="sail">${boat}</g><g class="flight">${birds}</g>`)
}
