export const findRedTiles = (rawInput: string) => {
  return rawInput
    .trim()
    .split('\n')
    .map((line) => line.split(',').map((lineItem) => parseInt(lineItem))) as [[number, number], [number, number]]
}

export const manhattanDistance = (locationA: [number, number], locationB: [number, number]) => {
  const absoluteValueOfXDiff = Math.abs(locationA[0] - locationB[0])
  const absoluteValueOfYDiff = Math.abs(locationA[1] - locationB[1])
  return absoluteValueOfXDiff + absoluteValueOfYDiff
}

export const findMaxPairs = (redTileLocations: [number, number][]): [[number, number], [number, number]] => {
  let maxPairs: [[number, number], [number, number]]
  let maxDistance = 0
  for (let i = 0; i < redTileLocations.length; i++) {
    for (let j = i + 1; j < redTileLocations.length; j++) {
      const distance = manhattanDistance(redTileLocations[i], redTileLocations[j])
      if (distance > maxDistance) {
        maxDistance = distance
        maxPairs = [redTileLocations[i], redTileLocations[j]]
      }
    }
  }
  return maxPairs
}

export const countTilesBetween = (tiles: [[number, number], [number, number]]) => {
  const width = Math.abs(tiles[0][0] - tiles[1][0]) + 1
  const height = Math.abs(tiles[0][1] - tiles[1][1]) + 1
  return width * height
}

export const part1 = (rawInput: string): number => {
  const redTileLocations = findRedTiles(rawInput)
  const maxPairs = findMaxPairs(redTileLocations)
  return countTilesBetween(maxPairs)
}

const allRedOrGreen = ([[xA, yA], [xB, yB]]: [[number, number], [number, number]], locations: string[]) => {
  if (xA === xB || yA === yB) return false
  const minX = Math.min(xA, xB)
  const maxX = Math.max(xA, xB)
  const minY = Math.min(yA, yB)
  const maxY = Math.max(yA, yB)

  // const currentLocations = locations.filter((location) => {
  //   const [x,y] = location.split(',').map(Number)
  //   return x <= maxX && x >= minX && y <= maxY && y >= minY
  // }).map(location => location.toString())
  if (
    locations.includes(`${minX},${minY}`) &&
    locations.includes(`${maxX},${minY}`) &&
    locations.includes(`${minX},${maxY}`) &&
    locations.includes(`${maxX},${maxY}`)
  ) {
    for (let x = minX; x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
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

export const part2 = (rawInput: string): number => {
  const redTileLocations = findRedTiles(rawInput)
  redTileLocations.sort(([, yA], [, yB]) => yA - yB)
  const allRedOrGreenTiles = findAllRedAndGreenTiles(redTileLocations)
  const maxPairs = findMaxPairsForRedGreen(redTileLocations, allRedOrGreenTiles)

  const count = countTilesBetween(maxPairs)
  console.log(count)
  return count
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
