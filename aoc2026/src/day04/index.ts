import run from "aocrunner"

// @ts-ignore
import {part1, part2, exampleInputPart1, exampleInputPart2} from "./solution.js"


run({
  part1: {
    tests: [
      {
        input: exampleInputPart1,
        expected: 16,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: exampleInputPart2,
        expected: 16,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})
