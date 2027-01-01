import { shuffle } from '../../helpers.js'

const hours = 'zerowa pierwsza druga trzecia czwarta piąta szósta siódma ósma dziewiąta dziesiąta jedenasta dwunasta trzynasta czternasta piętnasta szesnasta siedemnasta osiemnasta dziewiętnasta dwudziesta'.split(' ')
const units = 'zero jeden dwie trzy cztery pięć sześć siedem osiem dziewięć dziesięć jedenaście dwanaście trzynaście czternaście piętnaście szesnaście siedemnaście osiemnaście dziewiętnaście'.split(' ')

function words(h, m) {
  const hour = hours[h] ?? 'dwudziesta ' + hours[h - 20]
  if (!m) return h === 0 ? "północ" : hour
  const tens = ['', '', 'dwadzieścia', 'trzydzieści', 'czterdzieści', 'pięćdziesiąt']
  const minutes = m < 10 ? 'zero ' + units[m] : m < 20 ? units[m]
    : tens[Math.floor(m / 10)] + (m % 10 ? ' ' + units[m % 10] : '')
  return hour + ' ' + minutes
}

export default {
  id: 'zegar',
  title: 'Zegar analogowy',
  theme: 'yellow',
  setup(main, home, start) {
    main.innerHTML = `<div class="quiz yellow"><button id="back">← Menu</button>
    <form class="panel"><h2>Zegar analogowy</h2>
    <p><select aria-label="Tryb"><option value="12">12 h</option><option value="24">24 h</option></select>
    <select aria-label="Poziom"><option value="15">Łatwe · co 15 minut</option><option value="1">Trudne · co minutę</option></select></p>
    <label>Własna godzina (opcjonalnie)<br><input placeholder="np. 3:15 lub trzecia piętnaście"></label>
    <p role="alert"></p><button class="start">Zaczynamy</button></form></div>`
    main.querySelector('#back').onclick = home
    const form = main.querySelector('form')
    form.querySelectorAll('input,select').forEach(el => {
      el.style.cssText = 'font:inherit;padding:10px;border-radius:12px;max-width:100%'
    })
    form.onsubmit = e => {
      e.preventDefault()
      const [mode, step, input] = form.elements
      const cycle = Number(mode.value)
      const times = Array.from({length: cycle * 60 / step.value}, (_, i) => i * step.value)
      const value = input.value.trim().toLowerCase().replace(/\s+/g, ' ')
      const target = times.find(t => {
        const h = Math.floor(t / 60) || (cycle === 12 ? 12 : 0)
        return words(h, t % 60) === value || /^\d{1,2}:\d{2}$/.test(value)
          && Number(value.split(':')[0]) === h && Number(value.split(':')[1]) === t % 60
      })
      if (value && target == null) {
        form.querySelector('[role=alert]').textContent = 'Sprawdź tryb i poziom. Wpisz np. 3:15 lub trzecia piętnaście.'
        return
      }
      start({cycle, step: Number(step.value), times: value ? [target] : shuffle(times).slice(0, 10)})
    }
  },
  create({ count, cycle = 12, step = 15, times = shuffle(Array.from({length: 48}, (_, i) => i * 15)).slice(0, count) }) {
    return times.map(target => {
      const hour = Math.floor(target / 60) || (cycle === 12 ? 12 : 0)
      const digital = String(hour).padStart(2, '0') + ':' + String(target % 60).padStart(2, '0')
      return {
        prompt: 'Ustaw ' + digital + '<br><small>' + words(hour, target % 60) + '</small>',
        choices: [digital],
        correct: [true],
        mount(box, next) {
          box.style.display = 'block'
          box.innerHTML = `<canvas width="600" height="600" style="width:min(100%,300px);touch-action:none;cursor:pointer"></canvas>
          <div style="font-size:16px">Krótka · godziny <button>−1 godz.</button> <button>+1 godz.</button></div>
          <div style="font-size:16px">Długa · minuty <button>−${step} min</button> <button>+${step} min</button></div>
          ${cycle === 24 ? '<button>00–11</button>' : ''}`
          const canvas = box.querySelector('canvas')
          const ctx = canvas.getContext('2d')
          const controls = box.querySelectorAll('button')
          let time = 0
          let locked = false
          function draw() {
            ctx.setTransform(2, 0, 0, 2, 300, 300)
            ctx.clearRect(-150, -150, 300, 300)
            function line(angle, from, to, width, color) {
              ctx.save()
              ctx.rotate(angle * Math.PI / 30)
              ctx.beginPath()
              ctx.moveTo(0, -from)
              ctx.lineTo(0, -to)
              ctx.strokeStyle = color
              ctx.lineWidth = width
              ctx.lineCap = 'round'
              ctx.stroke()
              ctx.restore()
            }
            ctx.font = 'bold 22px sans-serif'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillStyle = '#283455'
            for (let i = 0; i < 60; i++) {
              line(i, i % 5 ? 137 : 130, 143, i % 5 ? 2 : 4, '#283455')
              if (!(i % 5)) {
                const a = i * Math.PI / 30
                ctx.fillText(i / 5 || 12, 110 * Math.sin(a), -110 * Math.cos(a))
                if (cycle === 24) {
                  ctx.save()
                  ctx.font = 'bold 15px sans-serif'
                  ctx.fillStyle = '#755087'
                  ctx.fillText(i ? i / 5 + 12 : '00', 84 * Math.sin(a), -84 * Math.cos(a))
                  ctx.restore()
                }
              }
            }
            line(time / 12, 0, 68, 11, '#283455')
            line(time, 0, 96, 6, '#c63762')
            if (controls[4]) controls[4].textContent = time >= 720 ? '12–23' : '00–11'
          }
          function change(delta) {
            time = (time + delta + cycle * 60) % (cycle * 60)
            draw()
            next.disabled = false
          }
          controls.forEach((button, i) => {
            button.style.cssText = 'display:inline-block;width:auto;min-height:40px;padding:7px;font-size:16px;margin:3px'
            button.onclick = () => change([-60, 60, -step, step, 720][i])
          })
          let dragging
          function move(e) {
            if (locked || !canvas.hasPointerCapture(e.pointerId)) return
            const rect = canvas.getBoundingClientRect()
            const x = e.clientX - rect.left - rect.width / 2
            const y = e.clientY - rect.top - rect.height / 2
            if (e.type === 'pointerdown') dragging = Math.hypot(x, y) < rect.width * .25
            const angle = Math.atan2(x, -y) / (2 * Math.PI)
            const scale = dragging ? 12 : 60
            const current = dragging ? Math.floor(time / 60) : time
            const tick = dragging ? 1 : step
            const delta = (Math.round(angle * scale / tick) * tick - current % scale + scale * 2) % scale
            change((delta > scale / 2 ? delta - scale : delta) * (dragging ? 60 : 1))
          }
          canvas.onpointerdown = e => {
            canvas.setPointerCapture(e.pointerId)
            move(e)
          }
          canvas.onpointermove = move
          draw()
          return () => {
            locked = true
            controls.forEach(button => button.disabled = true)
            return time === target
          }
        },
      }
    })
  },
}
