const svg = (body, box = '0 0 100 100') =>
  `<svg aria-hidden="true" viewBox="${box}" fill="none" stroke="#302849" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">${body}</svg>`
const smile =
  '<g fill="#302849" stroke="none"><ellipse cx="38" cy="51" rx="3" ry="5"/><ellipse cx="62" cy="51" rx="3" ry="5"/><g fill="#ff907e"><ellipse cx="30" cy="59" rx="6" ry="3"/><ellipse cx="70" cy="59" rx="6" ry="3"/></g></g><path d="M45 58q5 7 10 0" stroke-width="3"/>'
const star = svg(
  '<path fill="#ffd34d" d="M43 11Q50 -1 57 11L68 32 91 36Q101 38 93 47L77 64 80 87Q81 97 70 92L50 81 29 92Q18 97 20 85L23 64 6 46Q0 37 11 35L33 32Z"/>' +
    smile,
)
const faces = [
  svg(
    '<path fill="#fffaf9" d="M26 45C-5 0 37 -17 44 38H56C60 -16 103 -1 74 45C104 68 82 95 50 95S-5 68 26 45Z"/><path stroke="#ffa4bb" stroke-width="8" d="M27 19l7 16m39 -16-7 16"/><g transform="translate(-9 2) scale(1.18)">' +
      smile +
      '</g>',
  ),
  svg(
    '<path fill="#ff9846" d="M9 49Q0 0 14 8L36 24Q52 19 64 24L86 8Q100 0 91 49C110 105 -10 105 9 49Z"/><path fill="#fff3dc" stroke="none" d="M8 57Q31 54 50 73Q69 54 92 57C96 98 4 98 8 57"/><g transform="translate(-12 0) scale(1.24)">' +
      smile +
      '</g>',
  ),
]
const spark =
  '<path fill="#ffdb52" stroke-width="2.6" d="M0 -14Q2 -2 12 0Q2 2 0 14Q-2 2 -12 0Q-2 -2 0 -14Z"/>'
function picture(body) {
  return svg(
    `<ellipse cx="130" cy="146" rx="84" ry="7" fill="#36204a" opacity=".12" stroke="none"/>
 <g transform="translate(39 52)">${spark}</g><g transform="translate(212 102) scale(.8)">${spark}</g>
 <path d="M205 40l8 -9m0 20 13 -4M41 113l-10 5" stroke-width="4"/>${body}`,
    '0 0 260 164',
  )
}
function block(x, y, angle, color, letter) {
  return `<g transform="translate(${x} ${y}) rotate(${angle} 32 32)"><rect y="6" width="64" height="62" rx="12" fill="${color}"/><rect width="64" height="60" rx="12" fill="${color}"/><path d="M8 19Q7 7 19 8" stroke="#fff" opacity=".75"/><text x="32" y="46" font-size="44" font-weight="1000" text-anchor="middle" fill="#302849" stroke-width="1">${letter}</text></g>`
}
const pictures = [
  picture(
    block(95, 10, 7, '#ff91ae', 'A') +
      block(59, 76, -8, '#ffda57', 'E') +
      block(131, 76, 6, '#76dfcb', 'O'),
  ),
  picture(`<g fill="#fff7df">
 ${[72, 113, 154].map((x) => `<g transform="translate(${x} 60)"><rect width="23" height="72" fill="#ffefc4"/><path stroke="#dfae72" d="M9 13v43"/><rect x="-5" width="33" height="11" rx="4"/><rect x="-5" y="57" width="33" height="11" rx="4"/></g>`).join('')}
 <rect x="59" y="127" width="132" height="11" rx="4"/><rect x="50" y="137" width="150" height="11" rx="4" fill="#ffc971"/>
 <path fill="#ffc971" d="M55 50L121 12Q125 9 129 12L195 50V61H55Z"/>
 <path d="M55 51H195M112 30l9 13 9 -13m-18 13 9 -13 9 13m9 -12v12" stroke-width="4"/></g>`),
  picture(`<g transform="rotate(10 130 80)"><rect x="80" y="19" width="100" height="128" rx="16" fill="#9283df"/><rect x="80" y="12" width="100" height="128" rx="16" fill="#b9a2ff"/>
 <rect x="92" y="25" width="76" height="37" rx="8" fill="#f3ffdf"/><g transform="translate(80 -10)">${smile}</g>
 ${Array.from({ length: 6 }, (_, i) => `<rect x="${92 + (i % 3) * 27}" y="${73 + Math.floor(i / 3) * 30}" width="21" height="21" rx="5" stroke-width="3" fill="${['#ffdc56', '#ff99ae', '#80e4d1'][i % 3]}"/>`).join('')}
 <path stroke-width="3" d="M97 84h11m-5 -6v11m22 -5h10m16 -3h10m-10 6h10"/></g>`),
]
const cup = svg(
  '<path fill="#ffbd34" d="M31 17H5Q3 56 39 56M69 17H95Q97 56 61 56M43 55V78L25 84V94H75V84L57 78V55Z"/><path fill="#ffda54" d="M22 8H78Q81 66 50 66T22 8Z"/><g transform="translate(50 34)">' +
    spark +
    '</g>',
)
export { star, faces, cup, pictures }
