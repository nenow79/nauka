import grades from './nauka/klasy/index.js'
import assert from 'node:assert/strict'
for (const grade of grades) {
  assert.equal(new Set(grade.topics.map((t) => t.id)).size, grade.topics.length)
  for (const topic of grade.topics)
    for (const limit of topic.limits ?? [undefined]) {
      for (let i = 0; i < 100; i++) {
        const round = topic.create({ count: 10, limit })
        assert.equal(round.length, 10)
        for (const q of round) {
          assert.equal(q.correct.length, q.choices.length)
          assert(q.correct.some(Boolean))
          if (!q.multiple) assert.equal(q.correct.filter(Boolean).length, 1)
          if (topic.id === 'dzialania') {
            const [a, op, b] = q.display.split(' ')
            assert.equal(
              +q.choices[q.correct.indexOf(true)],
              op === '+' ? +a + +b : a - b,
            )
          }
          if (topic.id === 'samogloski')
            assert.deepEqual(
              q.correct,
              q.choices.map((c) => /[AEIOUYĄĘÓ]/.test(c)),
            )
          if (topic.id === 'rzymskie') {
            const parse = (s) =>
              Number(s) ||
              [...s].reduce(
                (n, c, j) =>
                  n +
                  { I: 1, V: 5, X: 10 }[c] *
                    (c === 'I' && /[VX]/.test(s[j + 1]) ? -1 : 1),
                0,
              )
            assert.equal(
              parse(q.display),
              parse(q.choices[q.correct.indexOf(true)]),
            )
          }
        }
      }
      console.log(grade.title, topic.title, limit ?? '', 'OK')
    }
}
