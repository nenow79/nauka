import { shuffle, numbers, choice } from '../../helpers.js'
const roman =
  '– I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX'.split(
    ' ',
  )

export default {
  id: 'rzymskie',
  title: 'Liczby rzymskie',
  icon: 'temple',
  theme: 'yellow',
  limits: [10, 20],
  create({ count, limit }) {
    const pool = numbers(limit)
    return shuffle([...pool])
      .slice(0, count)
      .map((n, i) =>
        choice('Wybierz tę samą liczbę.', i % 2 ? n : roman[n], n, pool, (x) =>
          i % 2 ? roman[x] : String(x),
        ),
      )
  },
}
