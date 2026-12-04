
export const parseInput = (rawInput: string): any => {
  return rawInput.split('')
}

export const nodes = ['r', 'o', 'y', 'g', 'b', 'v']

export function distance(a: string, b: string): number {
  if (a === b) return nodes.length
  const aIndex = nodes.indexOf(a)
  const bIndex = nodes.indexOf(b)
  if (aIndex > bIndex) return nodes.length - Math.abs(aIndex - bIndex)
  return Math.abs(bIndex - aIndex)
}

const calculateFullDistance = (input: string[]) => {
  return [nodes[0], ...input].reduce((acc, current, i, array) => {
    if (i === array.length - 1) return acc
    acc += distance(current, array[i + 1])
    return acc
  }, 0)
}

export const part1 = (rawInput: string): any => {
  const input = parseInput(rawInput)

  return calculateFullDistance(input)
}


export function reorder(input: string[]): string[] {
  const start = nodes[0]
  const uniqueValues: string[] = [...new Set(input)]
  const done = []
  const reordered: string[] = []

  let current = start
  let target = ''

  while (uniqueValues.length) {
    let maxDistance = 0
    uniqueValues.forEach((value) => {
      const currentDistance = distance(current, value)
      if (currentDistance > maxDistance) {
        maxDistance = currentDistance
        target = value
      }
    })
    reordered.push(...input.filter((value => value === target)))
    done.push(target)

    uniqueValues.splice(uniqueValues.indexOf(target), 1)
    current = target
  }

  return reordered
}


export const part2 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  const reordered = reorder(input)
  return calculateFullDistance(reordered)
}

export const exampleInputPart1 = `obbvb`
export const exampleInputPart2 = `rybryb`
