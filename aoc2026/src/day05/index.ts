import run from "aocrunner"

// @ts-ignore
import {part1, part2, exampleInputPart1} from "./solution.js"


run({
  part1: {
    tests: [
      {
        input: exampleInputPart1,
        expected: '4268',
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: exampleInputPart1,
        expected: 35332647,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})
