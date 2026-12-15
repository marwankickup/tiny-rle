import { readFileSync, writeFileSync, readdirSync } from 'fs'
const name = readdirSync('/input')[0]
const lines = readFileSync('/input/' + name, 'utf8').split('\n')
const t = Number(lines[0])
const out = []
for (let i = 1; i <= t; i++) {
  out.push(lines[i].replace(/(.)\1*/g, (m, c) => m.length + c))
}
writeFileSync('/output/' + name.replace('.in', '.out'), out.join('\n'))
