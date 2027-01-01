import grades from './klasy/index.js'
import { star, faces, cup, pictures } from './art.js'

const icons = {
  letters: pictures[0],
  temple: pictures[1],
  calculator: pictures[2],
}
let grade = grades[0]
const gradeBox = document.querySelector('#grade')
const main = document.querySelector('main')
const nav = document.querySelector('nav')
document.querySelector('#star').innerHTML = star
const names = ['Ala', 'Ada']
const scores = [0, 0]
let player = 0,
  limit = 10,
  topic,
  questions,
  index,
  points
function storage(save = false) {
  try {
    if (save)
      localStorage.setItem(`nauka.${grade.id}.points`, JSON.stringify(scores))
    else {
      scores.fill(0)
      const data = JSON.parse(localStorage.getItem(`nauka.${grade.id}.points`))
      if (
        Array.isArray(data) &&
        data.length === 2 &&
        data.every(Number.isSafeInteger)
      )
        scores.splice(0, 2, ...data)
    }
  } catch {
    document.querySelector('#warning').textContent =
      'Przeglądarka blokuje zapis. Punkty zostaną tylko do odświeżenia strony.'
  }
}
storage()
const arrow = '<span aria-hidden="true">→</span>'
function home() {
  const limits = [...new Set(grade.topics.flatMap((t) => t.limits ?? []))].sort(
    (a, b) => a - b,
  )
  if (!limits.includes(limit)) limit = limits[0]
  document.title = 'Nauka • ' + grade.title
  gradeBox.innerHTML =
    grades.length === 1
      ? grade.title
      : `<select aria-label="Klasa">${grades.map((g) => `<option value="${g.id}" ${g === grade ? 'selected' : ''}>${g.title}</option>`).join('')}</select>`
  gradeBox.onchange = (e) => {
    grade = grades.find((g) => g.id === e.target.value)
    storage()
    home()
  }

  nav.innerHTML = names
    .map(
      (name, i) =>
        `<button aria-pressed="${player === i}" data-id="${i}">${faces[i]}${name}</button>`,
    )
    .join('')
  nav.querySelectorAll('button').forEach(
    (b) =>
      (b.onclick = () => {
        player = Number(b.dataset.id)
        home()
      }),
  )
  main.innerHTML = `<h1>Cześć, ${player ? 'Ado' : 'Alu'}! <span class="wave">👋</span></h1>
 <p>Co dziś poćwiczymy?</p>
 <div class="cards">${grade.topics.map((t, i) => `<button class="card ${t.theme ?? 'pink'}" data-id="${i}">${icons[t.icon] ?? star}<strong>${t.title}</strong><span class="start">Zaczynamy ${arrow}</span></button>`).join('')}</div>
 <section class="scores">${cup}<h2>Tablica punktów</h2>${names.map((n, i) => `<div>${faces[i]}${n}<b>${scores[i]} pkt</b></div>`).join('')}</section>
 <div class="range" ${limits.length < 2 ? 'hidden' : ''}>Zakres liczb ${limits.map((n) => `<button aria-pressed="${limit === n}">do ${n}</button>`).join('')}</div>`
  main.querySelectorAll('.range button').forEach(
    (b, i) =>
      (b.onclick = () => {
        limit = limits[i]
        home()
      }),
  )
  main
    .querySelectorAll('.card')
    .forEach((b) => (b.onclick = () => openTopic(Number(b.dataset.id))))
}
function openTopic(id) {
  const setup = grade.topics[id].setup
  if (setup) setup(main, home, options => start(id, options))
  else start(id)
}
function start(id, options) {
  topic = grade.topics[id]
  gradeBox.textContent = grade.title
  questions = topic.create({
    count: 10,
    ...options,
    limit: topic.limits?.includes(limit) ? limit : topic.limits?.[0],
  })
  index = points = 0
  nav.innerHTML = `<span>${faces[player]}${names[player]}</span>`
  render()
}
function render() {
  const q = questions[index]
  main.innerHTML = `<div class="quiz ${topic.theme ?? 'pink'}"><div class="row"><button id="back">← Menu</button><b>${topic.title}</b><span>★ ${points}</span></div>
 <div class="panel">${
   q
     ? `<small>Zadanie ${index + 1} z ${questions.length}</small><h2>${q.prompt}</h2>
 ${q.display != null ? `<h1>${q.display}</h1>` : ''}
 <div class="choices ${q.multiple ? 'letters' : ''}">${q.mount ? "" : q.choices.map((c) => `<button aria-pressed="false">${c}</button>`).join('')}</div>
 <div role="status"></div><button class="start" id="next" disabled>Sprawdź</button>`
     : `${cup}<h1>${points === questions.length ? 'Brawo!' : 'Koniec rundy!'}</h1><p>Twój wynik to ${points} z ${questions.length} punktów.</p><button class="start" id="again">Jeszcze raz</button>`
 }
 </div></div>`
  window.scrollTo(0, 0)
  document.querySelector('#back').onclick = home
  if (!q) {
    document.querySelector('#again').onclick = () =>
      openTopic(grade.topics.indexOf(topic))
    return
  }
  const buttons = [...main.querySelectorAll('.choices button')]
  const next = document.querySelector('#next')
  const check = q.mount?.(main.querySelector(".choices"), next)
  const selected = buttons.map(() => false)
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (!q.multiple) selected.fill(false)
        selected[i] = !selected[i]
        buttons.forEach((el, j) => el.setAttribute('aria-pressed', selected[j]))
        next.disabled = !selected.some(Boolean)
      }),
  )
  next.onclick = () => {
    const ok = check ? check() : selected.every((v, i) => v === q.correct[i])
    buttons.forEach((b, i) => {
      b.disabled = true
      b.className = q.correct[i] ? 'good' : selected[i] ? 'bad' : ''
    })
    if (ok) {
      points++
      scores[player]++
      storage(true)
      main.querySelector('.row span').textContent = '★ ' + points
    }
    const solution = q.choices.filter((_, i) => q.correct[i]).join(', ')
    main.querySelector('[role=status]').textContent = ok
      ? 'Brawo! +1 pkt'
      : 'Poprawnie: ' + solution
    if (q.explanation) {
      main.querySelector('[role=status]').append(document.createElement('br'), q.explanation)
    }
    next.innerHTML =
      (index === questions.length - 1 ? 'Zobacz wynik' : 'Dalej') + ' ' + arrow
    next.onclick = () => {
      index++
      render()
    }
  }
}
home()
