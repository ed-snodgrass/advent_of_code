
export const parseInput = (rawInput: string): any => {
  const lines = rawInput.trim().split('\n').map(line => line.split(''))

  return lines
}

export const part1 = (rawInput: string): any => {
  const grid: string[][] = parseInput(rawInput)

  const treeLocations = findTreeLocations(grid)

  let squares:string[][] = []

  treeLocations.forEach((coordinate: string, treeIndex) => {
    const [x,y] = coordinate.split(',').map(Number)

    const leftovers = treeLocations.slice(treeIndex + 1)
    leftovers.forEach(location => {
      // console.log(`1. ${coordinate}`);
      const [rightX, rightY] = location.split(',').map(Number)
      if (y === rightY && rightX > x) {
        // console.log(`2. ${location}`)
        // console.log(`looking next for: ${x},${rightX - x + y}`)

        const indexOfDown = leftovers.indexOf(`${x},${rightX - x + y}`)
        if (indexOfDown > 0 ) {
          // console.log(`${indexOfDown}: ${leftovers[indexOfDown]}`)

          const [downX, downY] = leftovers[indexOfDown].split(',').map(Number)
          // console.log(`downY: ${downY} | y: ${y}`)
          if (downY > y) {
            // console.log(`3. ${leftovers[indexOfDown]}`)
            // console.log(`looking next for: ${`${rightX},${rightX - x + y}`}`)

            const indexOfCorner = leftovers.indexOf(`${rightX},${rightX - x + y}`)
            if (indexOfCorner > 0) {
              const [cornerX, cornerY] = leftovers[indexOfCorner].split(',').map(Number)
              // console.log(`4. ${leftovers[indexOfCorner]}`)
              if (cornerX > downX) {
                squares.push([coordinate, location, leftovers[indexOfDown], leftovers[indexOfCorner]])
              }
            }
          }
        }
      }
    })
  })
  // console.log(squares)
  return squares.length
}

export function manhattanDistance(a: string, b: string) {
  const [aX, aY] = a.split(',').map(Number)
  const [bX, bY] = b.split(',').map(Number)
  return Math.abs(aX - bX) + Math.abs(aY - bY)
}

export function findTreeLocations(grid: string[][]) {
  const treeLocations: string[] = grid.flatMap((row, rowIndex) => {
    return [...row].flatMap((column, colIndex) => {
      if (grid[rowIndex][colIndex] === '#') {
        return `${colIndex},${rowIndex}`
      }
      return []
    })
  })
  return treeLocations
}

export function createDistanceMap(treeLocations: string[]) {
  const distances = new Map<string, Map<number, string[]>>()

  function addNeighbor(point: string, distance: number, neighbor: string) {
    let byDistance = distances.get(point)
    if(!byDistance) {
      byDistance = new Map<number, string[]>()
      distances.set(point, byDistance)
    }
    const neighbors = byDistance.get(distance)
    if (neighbors) {
      neighbors.push(neighbor)
    } else {
      byDistance.set(distance, [neighbor])
    }
  }
  for (const [i, from] of treeLocations.entries()) {
    for (let j = i + 1; j < treeLocations.length; j++) {
      const to = treeLocations[j]!
      const distance = manhattanDistance(from, to)

      addNeighbor(from, distance, to)
    }
  }

  return distances
}

export const part2 = (rawInput: string): any => {

  const grid: string[][] = parseInput(rawInput)

  const treeLocations = findTreeLocations(grid)
  // console.log(treeLocations)
  const distanceMap = createDistanceMap(treeLocations)
  // console.log(distanceMap)
  // let squares: { distance: number; first: string; second: string; shared: string, origin: string }[] = []
  let squares: string[] = []

  function getOffsets(corner: string, adjacentCorner: string) {
    const [x,y] = corner.split(',').map(Number)
    const [otherX,otherY] = adjacentCorner.split(',').map(Number)
    return [otherX - x, otherY - y]
  }

  treeLocations.forEach((coordinate: string) => {
    const distances = distanceMap.get(coordinate) ?? []
    for (const [distance, neighbors] of distances) {
      // console.log(neighbors)
      // console.log(`looking at ${neighbors} that are {${distance}} from origin (${coordinate})`)

      const pairs: [string, string][] = []
      for (const [i, first] of neighbors.entries()) {
        for (const second of neighbors.slice(i + 1)) {
          pairs.push([first, second])
        }
      }

      pairs.forEach(([a,b]) => {
        const [originX, originY] = coordinate.split(',').map(Number)
        const [aXOffset, aYOffset] = getOffsets(coordinate, a)
        const [bXOffset, bYOffset] = getOffsets(coordinate, b)

        const [a1, a2] = [`${aYOffset},${-aXOffset}`,`${-aYOffset},${aXOffset}`]
        const isRightAngle = a1 === `${bXOffset},${bYOffset}` || a2 === `${bXOffset},${bYOffset}`
        if (isRightAngle) {

          // console.log(`${aXOffset},${aYOffset}|${bXOffset},${bYOffset}`)

          const oppositeCorner = `${aXOffset + bXOffset + originX},${aYOffset + bYOffset + originY}`
          if (treeLocations.includes(oppositeCorner)) {
            // console.log(`found a square: ${coordinate}|${a}|${b}|${oppositeCorner}`)
            squares.push(`${coordinate}|${a}|${b}|${oppositeCorner}`)
          }
        }
      })
    }
  })
  console.log(squares)
  return squares.length
}

export const exampleInputPart1 = `#...#
.....
.....
.....
#...#`
export const exampleInputPart2 = exampleInputPart1

export const exampleInputPart2_1_1 = `.#...
....#
.....
#....
...#.`
export const exampleInputPart2_1_2 = `.#...
....#
.....
#....
...#.`
export const exampleInputPart2_1_3 = `..#..
.....
#...#
.....
..#..`
export const exampleInputPart2_1_4 = `....#..
.......
#......
.......
......#
.......
..#....`
export const exampleInputPart2_6_1 = `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`
export const exampleInputPart2_6_2 = `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`
export const exampleInputPart2_5_1 = `#.###
.##.#
##.##
.#.#.
.##.#`
export const exampleInputPart2_196_1 = `#######
#######
#######
#######
#######
#######
#######`
