import run from "aocrunner"

// @ts-ignore
import {part1, part2, exampleInputPart1, exampleInputPart2} from "./solution.js"


run({
  part1: {
    tests: [
      {
        input: `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`,
        expected: 16,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})
