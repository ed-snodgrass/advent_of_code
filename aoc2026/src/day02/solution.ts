
export const parseInput = (rawInput: string): any => {
  return rawInput.split('')
}

const nodes = ['r', 'o', 'y', 'g', 'b', 'v']


export function distance(a: string, b: string): number {
  if (a === b) return nodes.length
  const aIndex = nodes.indexOf(a)
  const bIndex = nodes.indexOf(b)
  if (aIndex > bIndex) return nodes.length - Math.abs(aIndex - bIndex)
  return Math.abs(bIndex - aIndex)
}

export const part1 = (rawInput: string): any => {
  const input = parseInput(rawInput)

  return [nodes[0], ...input].reduce((acc, current, i, array) => {
    if (i === array.length - 1) return acc
    acc += distance(current, array[i + 1])
    return acc
  }, 0)
}

export const part2 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  return
}

export const exampleInputPart1 = `obbvb`
export const exampleInputPart2 = ``
