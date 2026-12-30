export function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function choice(prompt, display, answer, pool, format = String) {
  const others = shuffle(pool.filter((x) => x !== answer)).slice(0, 3)
  const options = shuffle([answer, ...others])
  return {
    prompt,
    display,
    choices: options.map((x) => format(x)),
    correct: options.map((x) => x === answer),
  }
}

export function numbers(max) {
  return Array.from({ length: max }, (_, i) => i + 1)
}
