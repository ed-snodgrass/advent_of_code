import * as fs from 'fs'
import {
  part1,
  part2,
  parseInput,
  exampleInputPart1,
  exampleInputPart2,
  Machine,
  configureMachineLights,
  flipTheBits,
  configureMachineJoltages,
  add,
} from './solution'

const input = fs.readFileSync(`${__dirname}/input.txt`, 'utf-8')

describe('Day10Test tests', () => {
  describe('flipTheBits', () => {
    describe('when [0], [0]', () => {
      it('should return [0]', () => {
        expect(flipTheBits([0], [0])).toStrictEqual([0])
      })
    })
    describe('when [0], [1]', () => {
      it('should return [1]', () => {
        expect(flipTheBits([0], [1])).toStrictEqual([1])
      })
    })
    describe('when [1], [1]', () => {
      it('should return [0]', () => {
        expect(flipTheBits([1], [1])).toStrictEqual([0])
      })
    })
    describe('when [1], [0]', () => {
      it('should return [1]', () => {
        expect(flipTheBits([1], [0])).toStrictEqual([1])
      })
    })
    describe('when [1,1,1,1], [1,1,1,1]', () => {
      it('should return [0, 0, 0, 0]', () => {
        expect(flipTheBits([1, 1, 1, 1], [1, 1, 1, 1])).toStrictEqual([0, 0, 0, 0])
      })
    })
  })

  describe('configureMachineLights', () => {
    let machines: Machine[]
    beforeEach(() => {
      machines = parseInput(exampleInputPart1)
    })
    describe('exampleInput', () => {
      describe('when configuring the first machine', () => {
        it('should take 2 button presses', () => {
          expect(configureMachineLights(machines[0])).toBe(2)
        })
      })
      describe('when configuring the second machine', () => {
        it('should take 3 button presses', () => {
          expect(configureMachineLights(machines[1])).toBe(3)
        })
      })
      describe('when configuring the third machine', () => {
        it('should take 2 button presses', () => {
          expect(configureMachineLights(machines[2])).toBe(2)
        })
      })
    })
  })
  describe('parseInput', () => {
    describe('exampleInput', () => {
      it('should find 3 machines', () => {
        const grid = parseInput(exampleInputPart1)
        expect(grid).toHaveLength(3)
      })
    })
    describe('input', () => {
      it('should find 156 machines', () => {
        expect(parseInput(input)).toHaveLength(156)
      })
    })
  })
  describe('part1', () => {
    describe('example input', () => {
      it('part1 should be 7', () => {
        expect(part1(exampleInputPart1)).toBe(7)
      })
    })
    describe('real input', () => {
      it('part1 should be 415', () => {
        expect(part1(input)).toBe(415)
      })
    })
  })
  describe('part2', () => {
    describe('add', () => {
      describe('adding 0101 to 0123', () => {
        it('should return 02224', () => {
          expect(add([0, 1, 2, 3], [0, 1, 0, 1])).toStrictEqual([0, 2, 2, 4])
        })
      })
    })
    describe('configureMachineJoltages', () => {
      let machines: Machine[]
      beforeEach(() => {
        machines = parseInput(exampleInputPart1)
      })
      describe('exampleInput', () => {
        describe('when configuring the first machine', () => {
          it('should take 10 button presses', () => {
            expect(configureMachineJoltages(machines[0])).toBe(10)
          })
        })
        describe('when configuring the second machine', () => {
          it('should take 12 button presses', () => {
            expect(configureMachineJoltages(machines[1])).toBe(12)
          })
        })
        describe('when configuring the third machine', () => {
          it('should take 11 button presses', () => {
            expect(configureMachineJoltages(machines[2])).toBe(11)
          })
        })
      })
      describe.skip("from the real input", () => {
        describe('when configuring the first machine', () => {
          beforeEach(() => {

            machines = parseInput(
              `[.#...#...#] (3,5,7,8) (0,3,4) (0,1,2,3,4,7,9) (0,1,3,4,6,7,9) (1,4,5,6,8) (0,1,6,9) (0,2,3,4,5,7,8,9) (1,2,5,6,7,9) (0,2,3,5,6,7,8,9) (0,2,3,4,5,7,8) {46,36,54,60,41,78,47,75,59,57}`,
            )
          })

          it('should take 10 button presses', () => {
            expect(configureMachineJoltages(machines[0])).toBe(10)
          })
        })
      })
    })
    describe('example input', () => {
      it('part2 should be 33', () => {
        expect(part2(exampleInputPart2)).toBe(33)
      })
    })
    describe('real input', () => {
      it('part2 should be...', () => {
        expect(part2(input)).toBe(null)
      })
    })
  })
})
