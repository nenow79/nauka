import { shuffle, numbers, choice } from '../../helpers.js'

export default {
  id: 'dzialania',
  title: 'Dodawanie i odejmowanie',
  icon: 'calculator',
  theme: 'mint',
  limits: [10, 20],
  create({ count, limit }) {
    const sums = []
    for (let a = 1; a <= limit; a++) {
      for (let b = 0; a + b <= limit; b++) sums.push([a, b])
    }
    const plus = shuffle([...sums])
    const minus = shuffle([...sums])
    const pool = [0, ...numbers(limit)]
    return Array.from({ length: count }, (_, i) => {
      const [a, b] = (i % 2 ? minus : plus).pop()
      const display = i % 2 ? `${a + b} − ${a}` : `${a} + ${b}`
      return choice('Wybierz wynik.', display, i % 2 ? b : a + b, pool)
    })
  },
}
