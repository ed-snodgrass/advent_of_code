import * as fs from 'fs'
import { exampleInputPart1, exampleInputPart2, findInstructionForBarcode, parseInput, part1, part2 } from './solution'

const input = fs.readFileSync(`${__dirname}/input.txt`, 'utf-8')

describe('Day04 tests', () => {
  describe('findInstructionForBarcode', () => {
    describe('invalid instructions', () => {
      describe('for g??bb', () => {
        it('should find instruction...', () => {
          expect(findInstructionForBarcode('g??bb')).toBe('gggbb')
        })
      })
    })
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
        expect(findInstructionForBarcode('o??v???y')).toBe('ooyvo')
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
    describe('real input', () => {
      it('part1 should be greater than 7142', () => {
        expect(part1(input)).toBeGreaterThan(7142)
      })

      it('part1 should be...', () => {
        expect(part1(input)).toBe(7973)
      })
    })
  })
  describe('part2', () => {
    describe('one single barcode', () => {
      it('should be rrovbrgogryybvro', () => {
        const fullBarCode = parseInput(exampleInputPart2).join('')
        expect(findInstructionForBarcode(fullBarCode)).toBe('rrovbrgogryybvro')
      })
    })
    describe('example input', () => {
      it('part2 should be...', () => {
        expect(part2(exampleInputPart2)).toBe(16)
      })
    })
    describe.skip('real input', () => {
      it('part2 should be...', () => {
        expect(part2(input)).toBe(null)
      })
    })
  })
})
