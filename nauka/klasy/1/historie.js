import { choice, numbers, shuffle } from '../../helpers.js'

// Formy dla 1, 2–4 i pozostałych liczb do 20.
const stories = {
  add: [
    ['🍓', 'truskawkę truskawki truskawek', 'Ala zebrała A. Ada zebrała B. Ile truskawek zebrały razem?'],
    ['🚗', 'autko autka autek', 'Tomek miał A. Dostał jeszcze B. Ile autek ma teraz?'],
    ['🌷', 'tulipan tulipany tulipanów', 'Mama posadziła A rano i B wieczorem. Ile tulipanów posadziła tego dnia?'],
    ['📚', 'książkę książki książek', 'Na górnej półce Ada ma A, a na dolnej B. Ile książek ma na obu półkach?'],
    ['⭐', 'gwiazdkę gwiazdki gwiazdek', 'W pierwszej rundzie Ala zdobyła A, a w drugiej B. Ile gwiazdek zdobyła łącznie?'],
  ],
  take: [
    ['🍎', 'jabłko jabłka jabłek', 'Ada miała A. Oddała bratu B. Ile jabłek jej zostało?'],
    ['🎈', 'balon balony balonów', 'Tata kupił A. Nadmuchał już B. Ile balonów musi jeszcze nadmuchać?'],
    ['🥕', 'marchewkę marchewki marchewek', 'Ala przyniosła A. Dała królikowi B. Ile marchewek jej zostało?'],
    ['🍪', 'ciastko ciastka ciastek', 'Babcia upiekła A. Dzieci zjadły B. Ile ciastek zostało?'],
    ['✏️', 'ołówek ołówki ołówków', 'Olek miał A. Pożyczył Adzie B. Ile ołówków mu zostało?'],
  ],
  compare: [
    ['🐚', 'muszelkę muszelki muszelek', 'Ada znalazła A, a Ala B. O ile więcej muszelek znalazła Ada?'],
    ['⚽', 'gol gole goli', 'Kuba strzelił A, a Olek B. O ile mniej goli strzelił Olek?'],
    ['🌳', 'drzewo drzewa drzew', 'Klasa Ali posadziła A, a klasa Ady B. O ile więcej drzew posadziła klasa Ali?'],
    ['🐟', 'rybkę rybki rybek', 'Ala ma A, a Ada B. Ile rybek brakuje Adzie, żeby miała tyle samo co Ala?'],
    ['🧱', 'klocek klocki klocków', 'Ada zbudowała wieżę z klocków. Zużyła A, a Ala B. O ile mniej klocków zużyła Ala?'],
  ],
  missing: [
    ['🍐', 'gruszkę gruszki gruszek', 'Ala miała A. Dostała gruszki od mamy i teraz ma B. Ile gruszek dostała?'],
    ['💎', 'kryształ kryształy kryształów', 'Ada ma A. Chce mieć B. Ile kryształów musi jeszcze zdobyć?'],
    ['🦋', 'motyla motyle motyli', 'Na początku Ala widziała A. Potem przyleciały kolejne i teraz widzi B. Ile motyli przyleciało?'],
    ['🎁', 'prezent prezenty prezentów', 'Tata zapakował A. Do zapakowania miał w sumie B. Ile prezentów zostało do zapakowania?'],
    ['🐌', 'ślimaka ślimaki ślimaków', 'Rano Ada narysowała A. Po południu dorysowała kolejne. Teraz ma na rysunku B. Ile ślimaków dorysowała?'],
  ],
}

function question(kind, [icon, forms, story], limit, hard) {
  const total = 3 + Math.floor(Math.random() * (limit - 2))
  const part = 1 + Math.floor(Math.random() * (total - (kind === 'missing' ? 2 : 1)))
  const adding = kind === 'add'
  const left = adding ? total - part : total
  const a = kind === 'missing' ? part : left
  const second = kind === 'missing' ? total : part
  const noun = forms.split(' ')
  const phrase = n => n + ' ' + noun[n === 1 ? 0 : n <= 4 ? 1 : 2]
  const prompt = story.replace(/\b[AB]\b/g, key => phrase(key === 'A' ? a : second))
  const answer = adding ? total : total - part
  const equation = left + (adding ? ' + ' : ' − ') + part
  const q = choice(prompt, null, answer, numbers(limit))
  const reasons = {
    add: 'Liczymy razem, więc dodajemy.',
    take: 'Szukamy tego, co zostało, więc odejmujemy.',
    compare: 'Obliczamy różnicę, więc odejmujemy.',
    missing: 'Od całości odejmujemy znaną część.',
  }
  q.explanation = reasons[kind] + ' ' + equation + ' = ' + answer
  q.mount = (box, next) => {
    const picture = document.createElement('div')
    picture.style.cssText = 'flex-basis:100%;font-size:26px;line-height:1.5'
    picture.hidden = hard
    const group = n => Array(n).fill(icon).join(' ')
    function illustrate(checked) {
      if (adding) picture.innerHTML = group(a) + ' + ' + group(part)
      else if (kind === 'take') picture.innerHTML = checked ? group(answer) + ' <s>' + group(part) + '</s>' : group(total)
      else if (kind === 'compare') picture.innerHTML = group(total) + '<br>' + group(part)
      else picture.innerHTML = group(part) + ' + ' + (checked ? group(answer) : '?') + ' = ' + group(total)
    }
    illustrate(false)
    box.append(picture)
    let operationOK = !hard
    let selected
    function showOptions(labels, select) {
      const buttons = labels.map((label, i) => {
        const button = document.createElement('button')
        button.textContent = label
        button.setAttribute('aria-pressed', false)
        button.onclick = () => select(i)
        box.append(button)
        return button
      })
      return buttons
    }
    function showAnswers() {
      const buttons = showOptions(q.choices, i => {
        selected = i
        buttons.forEach((button, j) => button.setAttribute('aria-pressed', i === j))
        next.disabled = false
      })
    }
    if (hard) {
      const hint = document.createElement('button')
      hint.textContent = 'Podpowiedź'
      hint.style.fontSize = '18px'
      hint.onclick = () => {
        picture.hidden = false
        hint.remove()
      }
      box.prepend(hint)
      const label = document.createElement('div')
      label.style.flexBasis = '100%'
      label.textContent = 'Wybierz działanie'
      box.append(label)
      const options = showOptions(shuffle([left + ' + ' + part, left + ' − ' + part]), i => {
        const chosen = options[i].textContent
        operationOK = chosen === equation
        label.textContent = 'Twój wybór: ' + chosen + '. Podaj wynik zadania.'
        options.forEach(button => button.remove())
        showAnswers()
      })
    } else showAnswers()
    return () => {
      picture.hidden = false
      illustrate(true)
      box.querySelectorAll('button').forEach(button => {
        button.disabled = true
        const i = q.choices.indexOf(button.textContent)
        if (i < 0) button.remove()
        else button.className = q.correct[i] ? 'good' : i === selected ? 'bad' : ''
      })
      return operationOK && q.correct[selected]
    }
  }
  return q
}

export default {
  id: 'historie',
  title: 'Zadania z treścią',
  theme: 'mint',
  limits: [10, 20],
  setup(main, home, start) {
    main.innerHTML = `<div class="quiz mint"><button id="back">← Menu</button>
      <div class="panel"><h2>Zadania z treścią</h2>
      <div class="choices"><button>Łatwe<br><small>Wybierz wynik</small></button>
      <button>Trudne<br><small>Wybierz działanie i wynik</small></button></div></div></div>`
    main.querySelector('#back').onclick = home
    main.querySelectorAll('.choices button').forEach((button, i) => {
      button.onclick = () => start({ hard: i === 1 })
    })
  },
  create({ count, limit, hard = false }) {
    const kinds = hard ? Object.keys(stories) : ['add', 'take']
    const pools = kinds.map(kind => shuffle([...stories[kind]]))
    const round = []
    while (round.length < count) {
      for (const i of shuffle([...pools.keys()])) {
        if (round.length === count) break
        const kind = kinds[i]
        if (!pools[i].length) pools[i] = shuffle([...stories[kind]])
        round.push(question(kind, pools[i].pop(), limit, hard))
      }
    }
    return round
  },
}
