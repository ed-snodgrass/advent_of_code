import * as fs from 'fs'
import { createDistanceMap, exampleInputPart1, part1, part2, manhattanDistance, parseInput, findTreeLocations } from './solution'

const input = fs.readFileSync(`${__dirname}/input.txt`, 'utf-8')

describe('Day03 tests', () => {
  describe('manhattanDistance', () => {
    describe('given 0,0 and 0,1', () => {
      it('should return 1', () => {
        expect(manhattanDistance('0,0', '0,1')).toBe(1)
      })
    })
    describe('given 0,0 and 1,0', () => {
      it('should return 1', () => {
        expect(manhattanDistance('0,0', '1,0')).toBe(1)
      })
    })
    describe('given 0,0 and 1,1', () => {
      it('should return 2', () => {
        expect(manhattanDistance('0,0', '1,1')).toBe(2)
      })
    })
    describe('given 1,0 and 4,1', () => {
      it('should return 4', () => {
        expect(manhattanDistance('1,0', '4,1')).toBe(4)
      })
    })
    describe('given 1,0 and 0,3', () => {
      it('should return 4', () => {
        expect(manhattanDistance('1,0', '0,3')).toBe(4)
      })
    })
    describe('given 1,0 and 3,4', () => {
      it('should return 6', () => {
        expect(manhattanDistance('1,0', '3,4')).toBe(6)
      })
    })
    describe("given 0,3 and 3,4", () => {
      it('should return 4', () => {
        expect(manhattanDistance('0,3', '3,4')).toBe(4)
      })
    })
    describe('given 4,1 and 3,4', () => {
      it('should return 4', () => {
        expect(manhattanDistance('4,1', '3,4')).toBe(4)
      })
    })
  })
  describe('createDistanceMap', () => {

    describe('for exampleInputPart1', () => {
      let map: Map<string, Map<number, string[]>>
      beforeEach(() => {
        map = createDistanceMap(findTreeLocations(parseInput(exampleInputPart1)))
      })
      it('should find 3 neighbors of 0,0', () => {
        const neighbors = [...(map.get('0,0')?.values() ?? [])].flat()
        expect(neighbors).toHaveLength(3)
      })
      it('should store each connection only from the earlier endpoint', () => {
        expect(map.get('0,0')?.get(4)).toContain('4,0')
        expect(map.get('4,0')?.get(4)).toEqual(['4,4'])
      })
    })
  })
  describe('part1', () => {
    describe('example input', () => {
      it('part1 should find 1 square for these', () => {
        expect(part1(exampleInputPart1)).toBe(1)
        expect(
          part1(`.#..#
.....
.....
.#..#
.....`),
        ).toBe(1)
        expect(
          part1(`.....
.....
.##..
.##..
.....`),
        ).toBe(1)
        expect(
          part1(`#.###
.##.#
##.##
.#.#.
.##.#`),
        ).toBe(1)
      })
      it('part1 should find 1 square for these', () => {
        expect(
          part1(`#..#
.##.
.##.
#..#`),
        ).toBe(2)
        expect(
          part1(`#...#
.....
..#.#
.....
#.#.#`),
        ).toBe(2)
        expect(
          part1(`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`),
        ).toBe(2)
        expect(
          part1(`.##..
.##.#
.....
#.##.
..##.`),
        ).toBe(2)
      })
    })
    describe('real input', () => {
      it('part1 should be...', () => {
        expect(part1(input)).toBe(384)
      })
    })
  })
  describe('part2', () => {
    describe('example input', () => {
      it('part2.1 should be 1', () => {
        expect(
          part2(`#...#
.....
.....
.....
#...#`),
        ).toBe(1)
      })
      it('part2.2 should be 1', () => {
        expect(
          part2(`.#...
....#
.....
#....
...#.`),
        ).toBe(1)
      })
      it('part2.3 should be 1', () => {
        expect(
          part2(`..#..
.....
#...#
.....
..#..`),
        ).toBe(1)
      })
      it('part2.4 should be 1', () => {
        expect(
          part2(`....#..
.......
#......
.......
......#
.......
..#....`),
        ).toBe(1)
      })
      it('part2.5 should be 6', () => {
        expect(
          part2(`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`),
        ).toBe(6)
      })
      it('part2.6 should be 6', () => {
        expect(
          part2(`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`),
        ).toBe(6)
      })
      it('part2.7 should be 5', () => {
        expect(
          part2(`#.###
.##.#
##.##
.#.#.
.##.#`),
        ).toBe(5)
      })
      it('part2.8 should be 196', () => {
        expect(
          part2(`#######
#######
#######
#######
#######
#######
#######`),
        ).toBe(196)
      })
    })
    describe('real input', () => {
      it('part2 should be...', () => {
        expect(part2(input)).toBe(1785)
      })
    })
  })
})
