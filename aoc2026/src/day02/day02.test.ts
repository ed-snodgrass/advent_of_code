import * as fs from "fs"
import { parseInput, part1, part2, distance, exampleInputPart1, exampleInputPart2 } from './solution'

const input = fs.readFileSync(`${__dirname}/input.txt`, 'utf-8');



describe('Day02 tests', () => {
  test('parseInput',() => {
    expect(parseInput('roygbv')).toEqual(['r', 'o', 'y', 'g', 'b', 'v'])
    expect(parseInput('obbvb')).toEqual(['o', 'b', 'b', 'v', 'b'])
  })
  test('distance', () => {
    expect(distance('r', 'r')).toBe(6)
    expect(distance('r', 'o')).toBe(1)
    expect(distance('r', 'y')).toBe(2)
    expect(distance('r', 'g')).toBe(3)
    expect(distance('r', 'b')).toBe(4)
    expect(distance('r', 'v')).toBe(5)
    expect(distance('o', 'o')).toBe(6)
    expect(distance('o', 'r')).toBe(5)
  })
  describe('part1', () => {

    describe('example input', () => {
      it('part1 should be...', () => {
        expect(part1(exampleInputPart1)).toBe(16)
      })
      describe('roygbv', () => {
        it('part1 should be 11', () => {
          expect(part1('roygbv')).toBe(11)
        })
      })
      describe('vbgyor', () => {
        it('part1 should be 30', () => {
          expect(part1('vbgyor')).toBe(30)
        })
      })
      describe('vvvvvv', () => {
        it('part1 should be 35', () => {
          expect(part1('vvvvvv')).toBe(35)
        })
      })
    })
    describe('real input', () => {
      it('part1 should be...', () => {
        expect(part1(input)).toBe(3337)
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
