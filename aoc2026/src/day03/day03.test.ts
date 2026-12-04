import * as fs from "fs"
import { parseInput, part1, part2, exampleInputPart1, exampleInputPart2 } from './solution'

const input = fs.readFileSync(`${__dirname}/input.txt`, 'utf-8');

describe('Day03 tests', () => {
  describe('part1', () => {
    describe('example input', () => {
      it('part1 should find 1 square for these', () => {
        expect(part1(exampleInputPart1)).toBe(1)
        expect(part1(`.#..#
.....
.....
.#..#
.....`)).toBe(1)
        expect(part1(`.....
.....
.##..
.##..
.....`)).toBe(1)
        expect(part1(`#.###
.##.#
##.##
.#.#.
.##.#`)).toBe(1)
      })
      it('part1 should find 1 square for these', () => {
        expect(part1(`#..#
.##.
.##.
#..#`)).toBe(2)
        expect(part1(`#...#
.....
..#.#
.....
#.#.#`)).toBe(2)
        expect(part1(`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`)).toBe(2)
        expect(part1(`.##..
.##.#
.....
#.##.
..##.`)).toBe(2)
      })
    })
    describe('real input', () => {
      it('part1 should be...', () => {
        expect(part1(input)).toBe(384)
      })
    })
  })
  describe.skip('part2', () => {
    describe('example input', () => {
      it('part2 should be...', () => {
        expect(part2(exampleInputPart2)).toBe(null)
      })
    })
    describe.skip('real input', () => {
      it('part2 should be...', () => {
        expect(part2(input)).toBe(null)
      })
    })
  })
})
