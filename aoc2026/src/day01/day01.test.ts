import * as fs from "fs"
import { parseInput, part1, part2, exampleInputPart1, exampleInputPart2, findThreeMostCommonIds, findThreeLeastCommonIds } from './solution'

const input = fs.readFileSync(`${__dirname}/input.txt`, 'utf-8');



describe('Day01 tests', () => {
  describe('findThreeMostCommonIds', () => {
    it('should find 76, 57, and 43 for example', () => {
      const parsedInput = parseInput(exampleInputPart1)
      expect(findThreeMostCommonIds(parsedInput)).toEqual(expect.arrayContaining([76,57,43]))
    })
  })
  describe('part1', () => {
    describe('example input', () => {
      it('part1 should be 186276', () => {
        expect(part1(exampleInputPart1)).toBe(186276)
      })
    })
    describe('real input', () => {
      it('part1 should be...', () => {
        expect(part1(input)).toBe(273992372)
      })
    })
  })
  describe('part2', () => {
    describe('findThreeLeastCommonIds', () => {
      it('should find 45, 78, and 55 for example', () => {
        const parsedInput = parseInput(exampleInputPart1)
        expect(findThreeLeastCommonIds(parsedInput)).toEqual(expect.arrayContaining([45, 78, 55]))
      })
    })
    describe('example input', () => {
      it('part2 should be...', () => {
        expect(part2(exampleInputPart2)).toBe(193050)
      })
    })
    describe('real input', () => {
      it('part2 should be...', () => {
        expect(part2(input)).toBe(100606968)
      })
    })
  })
})
