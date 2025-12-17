export const findRedTiles = (rawInput: string) => {
  return rawInput
    .trim()
    .split('\n')
    .map((line) => line.split(',').map(Number)) as [[number, number], [number, number]]
}

export const manhattanDistance = (locationA: [number, number], locationB: [number, number]) => {
  const absoluteValueOfXDiff = Math.abs(locationA[0] - locationB[0])
  const absoluteValueOfYDiff = Math.abs(locationA[1] - locationB[1])
  return absoluteValueOfXDiff + absoluteValueOfYDiff
}

export const part1 = (rawInput: string): number => {
  const redTileLocations = findRedTiles(rawInput)
  const rectangles = createRectangleMap(redTileLocations)
  return Array.from(rectangles.values())[0]
}

const allRedOrGreen = ([[xA, yA], [xB, yB]]: [[number, number], [number, number]], locations: string[]) => {
  if (xA === xB || yA === yB) return false
  const minX = Math.min(xA, xB)
  const maxX = Math.max(xA, xB)
  const minY = Math.min(yA, yB)
  const maxY = Math.max(yA, yB)

  if (
    locations.includes(`${minX},${minY}`) &&
    locations.includes(`${maxX},${minY}`) &&
    locations.includes(`${minX},${maxY}`) &&
    locations.includes(`${maxX},${maxY}`)
  ) {
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        if (!locations.includes(`${x},${y}`)) {
          return false
        }
      }
    }
  } else {
    return false
  }
  return true
}

const findMaxPairsForRedGreen = (
  redTileLocations: [[number, number], [number, number]],
  allTiles: [number, number][],
) => {
  console.time('findMaxPairsForRedGreen')
  let maxPairs: [[number, number], [number, number]]
  let maxDistance = 0
  const allTilesMap = allTiles.map(tile => tile.toString())

  for (let i = 0; i < redTileLocations.length; i++) {
    console.time(`findMaxPairsForRedGreen_${i}`)

    for (let j = i + 1; j < redTileLocations.length; j++) {
      // console.time(`findMaxPairsForRedGreen_${i}_${j}`)
      const distance = manhattanDistance(redTileLocations[i], redTileLocations[j])

      if (distance > maxDistance && allRedOrGreen([redTileLocations[i], redTileLocations[j]], allTilesMap)) {
        maxDistance = distance
        maxPairs = [redTileLocations[i], redTileLocations[j]]
        console.log(`found max pairs: ${JSON.stringify(maxPairs)}`)
      }
      // console.timeEnd(`findMaxPairsForRedGreen_${i}_${j}`)
    }
    console.timeEnd(`findMaxPairsForRedGreen_${i}`)

  }
  console.timeEnd('findMaxPairsForRedGreen')

  return maxPairs
}

const findAllRedAndGreenTiles = (redTileLocations: [[number, number], [number, number]]) => {
  console.time('findAllRedAndGreenTiles')
  const keepers = []
  const maxX = Math.max(...redTileLocations.map((location) => location[0]))
  const maxY = Math.max(...redTileLocations.map((location) => location[1]))
  let startX: number,
    nextStartX: number,
    endX = maxX
  for (let yIndex = 0; yIndex <= maxY; yIndex++) {
    const redTileLocationsForRow = redTileLocations.filter((location) => location[1] === yIndex)
    const isRedTileRow = redTileLocationsForRow?.length > 0

    if (isRedTileRow) {
      startX = Math.min(...redTileLocationsForRow.map((location) => location[0]))

      for (let xIndex = startX; xIndex <= endX; xIndex++) {
        keepers.push([xIndex, yIndex])
      }
      if (yIndex < maxY - 1) {
        const redTileLocationsForNextRow = redTileLocations.filter((location) => location[1] === yIndex + 2)
        nextStartX = Math.min(...redTileLocationsForNextRow.map((location) => location[0]))
        if (nextStartX > startX) {
          for (let xIndex = nextStartX; xIndex <= endX; xIndex++) {
            keepers.push([xIndex, yIndex + 1])
          }
        } else {
          for (let xIndex = startX; xIndex <= endX; xIndex++) {
            keepers.push([xIndex, yIndex + 1])
          }
        }
      }
    }
  }
  console.timeEnd('findAllRedAndGreenTiles')

  return keepers
}

const createBoundary = (redTileLocations: [[number, number], [number, number]]) => {
  console.time('createBoundary')
  const boundary = []
  const maxX = Math.max(...redTileLocations.map((location) => location[0]))
  const maxY = Math.max(...redTileLocations.map((location) => location[1]))
  const minY = Math.min(...redTileLocations.map((location) => location[1]))
  let startX: number,
    nextStartX: number,
    endX: number

  startX = redTileLocations[0][0]
  endX = redTileLocations[1][0]
  // first row
  for (let xIndex = startX - 1; xIndex <= endX + 1; xIndex++) {
    boundary.push([xIndex, minY - 1])
  }
  for (let yIndex = minY; yIndex <= maxY; yIndex += 1) {
    const redTileLocationsForRow = redTileLocations.filter((location) => location[1] === yIndex)
    const isRedTileRow = redTileLocationsForRow?.length > 0

    if (isRedTileRow) {
      const redTileXsForRow = redTileLocationsForRow.map((location) => location[0])
      if (redTileXsForRow.length > 2) {
        console.warn('ruhrow')
        // endX = Math.max(...redTileXsForRow)
      }
      startX = Math.min(...redTileXsForRow)
      boundary.push([startX - 1, yIndex])
      boundary.push([endX + 1, yIndex])

      //non-red tile row
      if (yIndex < maxY) {
        const redTileLocationsForNextRow = redTileLocations.filter((location) => location[1] === yIndex + 2)
        nextStartX = Math.min(...redTileLocationsForNextRow.map((location) => location[0]))
        if (nextStartX > startX) {
          boundary.push([nextStartX - 1, yIndex + 1])
        } else {
          boundary.push([startX - 1, yIndex + 1])
        }
        boundary.push([endX + 1, yIndex + 1])
      } else if (yIndex === maxY) {
        // last row
        for (let xIndex = startX - 1; xIndex <= endX + 1; xIndex++) {
          boundary.push([xIndex, maxY + 1])
        }
      }
    }
  }
  console.timeEnd('createBoundary')

  return boundary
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

export const part2 = (rawInput: string): number => {
  const redTileLocations = findRedTiles(rawInput)
  redTileLocations.sort(([, yA], [, yB]) => yA - yB)
  const rectangles = createRectangleMap(redTileLocations)

  // const allRedOrGreenTiles = findAllRedAndGreenTiles(redTileLocations)
  const boundary = createBoundary(redTileLocations)
  let found = false
  rectangles.forEach((area, key) => {
    const corners = key.split(':').map(corner => corner.split(',').map(Number))

  })
  // const maxPairs = findMaxPairsForRedGreen(redTileLocations, allRedOrGreenTiles)

  // const count = countTilesBetween(maxPairs)
  // console.log(count)
  return -1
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
