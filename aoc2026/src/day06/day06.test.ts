import * as fs from 'fs'
import { exampleInputPart1, exampleInputPart2, parseInput, part1, part2 } from './solution'

const input = fs.readFileSync(`${__dirname}/input.txt`, 'utf-8')

describe('Day06 tests', () => {
  let parsedInput: [number, number[]][]

  describe('example input', () => {
    beforeEach(() => {
      parsedInput = parseInput(exampleInputPart1)
    })
    describe('parseInput', () => {
      it('should return 7 lights', () => {
        expect(parsedInput.length).toBe(7)
      })
    })
    describe('part1', () => {
      it('should be...', () => {
        expect(part1(exampleInputPart1)).toBe(6)
      })
    })
  })
  describe('real input', () => {
    it('part1 should be 246', () => {
      expect(part1(input)).toBe(246)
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
