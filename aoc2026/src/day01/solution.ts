export const parseInput = (rawInput: string): number[] => {
  return rawInput.split('\n').map(line => +line)
}

export const findThreeMostCommonIds = (input: number[]) => {
  const counts = input.reduce((acc, item) => {
    return acc.set(item, (acc.get(item) || 0) + 1)
  }, new Map<number, number>())

  return Array.from(counts.entries())
    .sort(([, countA], [, countB]) => countB - countA)
    .slice(0, 3)
    .map(([item]) => item)
}


export const findThreeLeastCommonIds = (input: number[]) => {
  const counts = input.reduce((acc, item) => {
    return acc.set(item, (acc.get(item) || 0) + 1)
  }, new Map<number, number>())

  return Array.from(counts.entries())
    .sort(([, countA], [, countB]) => countA - countB)
    .slice(0, 3)
    .map(([item]) => item)
}

export const part1 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  const threeMostCommonIds = findThreeMostCommonIds(input)
  return threeMostCommonIds.reduce((acc, item) => {
    return acc * item
  }, 1)
}

export const part2 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  const threeLeastCommonIds = findThreeLeastCommonIds(input)
  return threeLeastCommonIds.reduce((acc, item) => {
    return acc * item
  }, 1)
}

export const exampleInputPart1 = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`

export const exampleInputPart2 = exampleInputPart1
