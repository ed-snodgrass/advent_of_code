import * as fs from "fs"
import { parseInput, part1, part2, exampleInputPart1, calculateButtonPresses } from './solution'

const input = fs.readFileSync(`${__dirname}/input.txt`, 'utf-8')

describe('Day05 tests', () => {

  describe('buttonPress', () => {
    describe('pressing [3]', () => {
      it('should return 3', () => {
        expect(calculateButtonPresses(['3'])).toBe(3)
      })
    })
    describe('pressing [3]', () => {
      it('should return 3', () => {
        expect(calculateButtonPresses(['3', '3'])).toBe(33)
      })
    })
    describe('pressing `[9]`', () => {
      it('should return ', () => {
        expect(calculateButtonPresses(['9'])).toBe(9)
      })
    })
    describe('pressing `[9][*9]`', () => {
      it('should return ', () => {
        expect(calculateButtonPresses(['9', '*9'])).toBe(81)
      })
    })
    describe('pressing `[9][*9][/2]`', () => {
      it('should return ', () => {
        expect(calculateButtonPresses(['9', '*9', '/2'])).toBe(40)
      })
    })
    describe('pressing `[9][*9][/2][1->9]`', () => {
      it('should return ', () => {
        expect(calculateButtonPresses(['9', '*9', '/2', '1->9'])).toBe(40)
      })
    })
    describe('pressing `[9][*9][1->9]`', () => {
      it('should return ', () => {
        expect(calculateButtonPresses(['9', '*9', '1->9'])).toBe(89)
      })
    })
    describe('pressing `[9][*9][/2][1->9][oct]`', () => {
      it('should return ', () => {
        expect(calculateButtonPresses(['9', '*9', '/2', '1->9', 'oct'])).toBe(50)
      })
    })
    describe('pressing `[9][*9][/2][1->9][oct][bksp]`', () => {
      it('should return ', () => {
        expect(calculateButtonPresses(['9', '*9', '/2', '1->9', 'oct', 'bksp'])).toBe(5)
      })
    })
    describe('pressing `[9][*9][9]`', () => {
      it('should return ', () => {
        expect(calculateButtonPresses(['9', '*9', '9'])).toBe(819)
      })
    })
  })
  describe('part1', () => {

    describe('example input', () => {
      describe('parseInput', () => {
        it("should return ['9','*9','/2','1->9','oct','bksp']", () => {
          expect(parseInput(exampleInputPart1)).toEqual(['9', '*9', '/2', '1->9', 'oct', 'bksp'])
        })
      })
      it('part1 should be...', () => {
        expect(part1(exampleInputPart1)).toBe(4268)
      })
    })
    describe('real input', () => {
      it('part1 should be...', () => {
        expect(part1(input)).toBe(26341)
      })
    })
  })
  describe.skip('part2', () => {
    describe('example input', () => {
      it('part2 should be...', () => {
        expect(part2(exampleInputPart1)).toBe(null)
      })
    })
    describe.skip('real input', () => {
      it('part2 should be...', () => {
        expect(part2(input)).toBe(null)
      })
    })
  })
})
