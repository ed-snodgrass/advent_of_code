import * as fs from "fs"
import { parseInput, part1, part2, exampleInputPart1, exampleInputPart2, findThreeMostCommonIds } from './solution'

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
  describe.skip('part2', () => {
    describe('example input', () => {
      it('part2 should be...', () => {
        expect(part2(exampleInputPart2)).toBe(null)
      })
    })
    describe('real input', () => {
      it('part2 should be...', () => {
        expect(part2(input)).toBe(null)
      })
    })
  })
})
