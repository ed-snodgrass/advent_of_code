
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

export const part2 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  return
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
