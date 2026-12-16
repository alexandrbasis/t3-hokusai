const svg = (n: number, height: number, inside: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${height}">${inside}</svg>`
// Faint fibers and two scales of noise. Repeated on the sheet, not on each row.
export const grain = svg(
  176,
  176,
  `<filter id="w" x="0" y="0" width="1" height="1">
<feTurbulence baseFrequency=".39 .65" type="fractalNoise" numOctaves="3" seed="21" stitchTiles="stitch"/>
<feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="2" intercept="-.57"/><feFuncG type="linear" slope="2" intercept="-.6"/><feFuncB type="linear" slope="2" intercept="-.64"/></feComponentTransfer>
</filter><rect width="176" height="176" filter="url(#w)" opacity=".105"/>
<path stroke="#a57945" opacity=".18" fill="none" stroke-width=".55" d="M8 65l10 2m19-16 3-6m56-6-12 5m27-34 2 6m39 44-6 4m-20 46 5 1m-42 22-6-3m20 29 3-7M21 94l-6 4m9 50 14-1M47 29l4 1m15 56 12-5m76 86 1-9M7 14l9 2M65 111l-7 8m62-36 4-5"/>
<path stroke="#fffae8" opacity=".16" fill="none" stroke-width=".65" d="M22 46l-5 6m69 8 5 3m63-47-8 7M73 149l-6 7m44-24 13-1M40 77l10-1m100 17 4-5M92 97l-1 4M29 132l5-6M158 127l-5 1M73 21l-9 6"/>`,
)
// The overlapping scallop pattern on the foot of the sidebar fades before the labels.
// Five complete repeats per tile. This keeps the joins invisible even on
// an expanded sidebar. The CSS still shows 272 drawing units at normal width.
export const waves = svg(
  300,
  340,
  `<defs>
<path id="fan" d="M-30 0a30 30 0 0 1 60 0M-25-4a25.35 25.35 0 0 1 50 0M-20-8a21.54 21.54 0 0 1 40 0M-14-11a17.9 17.9 0 0 1 28 0M-8-13a15.3 15.3 0 0 1 16 0"/>
<pattern id="o" width="60" height="30" patternUnits="userSpaceOnUse" stroke="#476f8d" stroke-width="1.1" fill="none"><use href="#fan" x="30" y="30"/><use href="#fan" x="0" y="15"/><use href="#fan" x="60" y="15"/><use href="#fan" x="0" y="45"/><use href="#fan" x="60" y="45"/></pattern>
<linearGradient id="l" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".48" stop-color="white" stop-opacity=".34"/><stop offset="1" stop-color="white"/></linearGradient>
<mask id="m"><rect width="300" height="340" fill="url(#l)"/></mask></defs><rect width="300" height="340" opacity=".22" fill="url(#o)" mask="url(#m)"/>`,
)
