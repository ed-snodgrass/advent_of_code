export const findRedTiles = (rawInput: string) => {
  return rawInput
    .trim()
    .split('\n')
    .map((line) => line.split(',').map(Number)) as [[number, number], [number, number]]
}

export const part1 = (rawInput: string): number => {
  const redTileLocations = findRedTiles(rawInput)
  const rectangles = createRectangleMap(redTileLocations)
  return Array.from(rectangles.values())[0]
}

const createRectangleMap = (redTileLocations: [number, number][]): Map<string, number> => {
  let rectangles: Map<string, number> = new Map()

  for (let i = 0; i < redTileLocations.length; i++) {
    const [xA, yA] = redTileLocations[i]
    for (let j = i + 1; j < redTileLocations.length; j++) {
      const [xB, yB] = redTileLocations[j]

      if (xA === xB || yA === yB) continue

      const minX = Math.min(xA, xB)
      const maxX = Math.max(xA, xB)
      const minY = Math.min(yA, yB)
      const maxY = Math.max(yA, yB)

      rectangles.set(`${minX},${minY}:${maxX},${minY}:${maxX},${maxY}:${minX},${maxY}`, (1 + maxX - minX) * (1 + maxY - minY))
    }
  }
  return new Map([...rectangles.entries()].sort((a,b) => b[1] - a[1]))
}

const getClockwiseCorners = ([xA, yA]: [number, number], [xB, yB]: [number, number]): Rectangle => {
  let minX = xA
  let maxX = xB
  let minY = yA
  let maxY = yB

  if (maxX < minX) {
    minX = xB
    maxX = xA
  }

  if (maxY < minY) {
    minY = yB
    maxY = yA
  }

  return {minX, maxX, minY, maxY}
}

type Rectangle = {
  minX: number
  maxX: number
  minY: number
  maxY: number
}

const findLargestArea = (redTileLocations: [number, number][]): number => {
  let largestArea = 0

  for (let i = 0; i < redTileLocations.length - 1; i++) {
    const [xA, yA] = redTileLocations[i]

    for (let j = i + 1; j < redTileLocations.length; j++) {
      const [xB, yB] = redTileLocations[j]

      if (xA === xB || yA === yB) continue

      const corners = getClockwiseCorners(redTileLocations[i], redTileLocations[j])
      const intersects = hasIntersection(redTileLocations, corners)

      if (!intersects) {
        const area = (1 + corners.maxX - corners.minX) * (1 + corners.maxY - corners.minY)
        if (area > largestArea) {
          largestArea = area
        }
      }
    }
  }
  return largestArea
}

function hasIntersection(redTiles: [number, number][], possibleRectangle: Rectangle) {
  // TODO this function has a bug...
  //  for the example input, [(7,1), (2,3)], [(11,1), (9,5)], [(9,7), (2,5)]
  for (let i = 0; i < redTiles.length; i++) {
    let j = i + 1
    if (j >= redTiles.length) {
      j = 0
    }

    const otherRectangleToCheck = getClockwiseCorners(redTiles[i], redTiles[j])

    if (
      possibleRectangle.minX < otherRectangleToCheck.maxX &&
      possibleRectangle.maxX > otherRectangleToCheck.minX &&
      possibleRectangle.minY < otherRectangleToCheck.maxY &&
      possibleRectangle.maxY > otherRectangleToCheck.minY
    ) {
      return true
    }
  }

  return false
}

export const part2 = (rawInput: string): number => {
  const redTileLocations = findRedTiles(rawInput)

  return findLargestArea(redTileLocations)
}

export const exampleInputPart1 = `7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3`

export const exampleInputPart2 = exampleInputPart1
