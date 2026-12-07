import * as fs from "fs"
import { parseInput, part1, part2, exampleInputPart1, exampleInputPart2 } from './solution'

const input = fs.readFileSync(`${__dirname}/input.txt`, 'utf-8');

export function findInstructionForBarcode(barcode: string) {
  return ''
}

describe('Day04 tests', () => {
  describe('findInstructionForBarcode', () => {
    describe('for rgbrgbrgbr', () => {
      it('should find instruction...', () => {
        expect(findInstructionForBarcode('rgbrgbrgbr')).toBe('rgb')
      })
    })
    describe('for ?rv', () => {
      it('should find instruction...', () => {
        expect(findInstructionForBarcode('?rv')).toBe('vr')
      })
    })
    describe('for o??v???y', () => {
      it('should find instruction...', () => {
        expect(findInstructionForBarcode('o??v???y')).toBe('ovyvo')
      })
    })
    describe('for ??bg?v??', () => {
      it('should find instruction...', () => {
        expect(findInstructionForBarcode('??bg?v??')).toBe('bvbg')
      })
    })
    describe('for ??b?????', () => {
      it('should find instruction...', () => {
        expect(findInstructionForBarcode('??b?????')).toBe('b')
      })
    })
    describe('for ???', () => {
      it('should find instruction...', () => {
        expect(findInstructionForBarcode('???')).toBe('r')
      })
    })
  })
  describe('part1', () => {
    describe('example input', () => {
      it('part1 should be 16', () => {
        expect(part1(exampleInputPart1)).toBe(16)
      })
    })
    describe.skip('real input', () => {
      it('part1 should be...', () => {
        expect(part1(input)).toBe(null)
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
