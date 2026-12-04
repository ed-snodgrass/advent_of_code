import * as fs from "fs"
import { nodes, parseInput, part1, part2, distance, exampleInputPart1, exampleInputPart2, reorder } from './solution'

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
  describe('part2', () => {
    test('reorder', () => {
      expect(reorder('rybryb'.split(''))).toEqual('rrbbyy'.split(''))
      expect(reorder('vrvbvg'.split(''))).toEqual('rvvvbg'.split(''))
      expect(reorder('groovyyoyo'.split(''))).toEqual('rvgyyyoooo'.split(''))
      expect(reorder('roygbvroygbvroygbv'.split(''))).toEqual('rrrvvvbbbgggyyyooo'.split(''))
    })
    describe('example input', () => {
      it('part2 should be...', () => {
        expect(part2('rybryb')).toBe(32)
        expect(part2('vrvbvg')).toBe(33)
        expect(part2('groovyyoyo')).toBe(55)
        expect(part2('roygbvroygbvroygbv')).toBe(103)
      })
    })
    describe('real input', () => {
      it('part2 should be...', () => {
        expect(part2(input)).toBe(5539)
      })
    })
  })
})
