import { shuffle } from '../../helpers.js'
const words =
  'kot piesek las domek mama tata rower kura ryba ser balon zegar lala okulary motyl żaba koń łódka słońce góra chmura jabłko batonik woda rzeka trawa lody zupa buty kubek ptak mak tort rakieta pajac lalka burak zamek palma zebra krowa okno szkoła klasa klocki pąk wąż zęby ręka gęś wózek stół żółw król sowa słoń kogut basen banan worek parasol ucho auto ekran ul osa igła indyk nos smok'.split(
    ' ',
  )

export default {
  id: 'samogloski',
  title: 'Samogłoski',
  icon: 'letters',
  theme: 'pink',
  create({ count }) {
    return shuffle([...words])
      .slice(0, count)
      .map((word) => {
        const choices = [...word.toUpperCase()]
        return {
          prompt: 'Zaznacz wszystkie samogłoski.',
          multiple: true,
          choices,
          correct: choices.map((c) => 'AĄEĘIOÓUY'.includes(c)),
        }
      })
  },
}
