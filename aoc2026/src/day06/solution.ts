
export type Light = [number, number[]]

export const parseInput = (rawInput: string): Light[] => {
  const lines = rawInput.trim().split('\n')
  return lines.map((line): Light => {
    const [light, connections] = line.split('-')

    return [+light, connections.split(',').map(Number)]
  })
}

export const findAllConnections = (lightConnections: Light[]) => {
  const allConnections = new Map()

  lightConnections.forEach(([light, connections]) => {
    if (allConnections.has(light)) {
      allConnections.get(light).push(...connections)
    } else {
      allConnections.set(light, [...connections])
    }
    connections.forEach((connection) => {
      if (allConnections.has(connection)) {
        allConnections.get(connection).push(light)
      } else {
        allConnections.set(connection, [light])
      }
    })
  })

  return allConnections
}

const findLightsCount = (allConnections: Map<number, number[]>) => {
  const uniqueNumbers = new Set<number>()

  for (const [key, values] of allConnections) {
    uniqueNumbers.add(key)
    for (const value of values) {
      uniqueNumbers.add(value)
    }
  }

  return uniqueNumbers.size

}

export const part1 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  const allConnections = findAllConnections(input)
  // console.log(`145 -> ${allConnections.get(145)}`)
  // console.log(`123 -> ${allConnections.get(123)}`)
  // console.log(`1581 -> ${allConnections.get(1581)}`)
  // console.log(`1137 -> ${allConnections.get(1137)}`)
  // console.log(`1255 -> ${allConnections.get(1255)}`)
  // console.log(allConnections.get(912))
  // console.log(allConnections.get(474))

  const corners: Light[] = []
  const alongEdges: Light[] = []

  for (const [light, connections] of allConnections) {
    if (connections.length === 2) {
      corners.push([light, connections])
    } else if (connections.length === 3) {
      alongEdges.push([light, connections])
    }
  }

  const [firstCorner, firstCornerEdges] = corners[0]
  const cornersKeys = corners.map(([key,]) => key)
  // console.log(`cornersKeys: ${cornersKeys}`)
  const edgeKeys = alongEdges.map(([key]) => key)

  const firstRow = [firstCorner]
  const secondRow = []

  let keepLooking = true
  let nextLight: Light
  let previousKey = firstCorner
  if (edgeKeys.includes(firstCornerEdges[0])) {
    const index = edgeKeys.indexOf(firstCornerEdges[0])
    nextLight = alongEdges[index]
    firstRow.push(firstCornerEdges[0])
    secondRow.push(firstCornerEdges[1])
  } else {
    const index = edgeKeys.indexOf(firstCornerEdges[1])
    nextLight = alongEdges[index]
    firstRow.push(firstCornerEdges[1])
    secondRow.push(firstCornerEdges[0])
  }

  while (keepLooking) {

    const nextKey = nextLight[0]

    const [nextLightEdgeA, nextLightEdgeB] = nextLight[1].filter(light => light != previousKey)
    if (edgeKeys.includes(nextLightEdgeA)) {
      nextLight = alongEdges[edgeKeys.indexOf(nextLightEdgeA)]
      firstRow.push(nextLightEdgeA)
      secondRow.push(nextLightEdgeB)
    } else if (edgeKeys.includes(nextLightEdgeB)) {
      nextLight = alongEdges[edgeKeys.indexOf(nextLightEdgeB)]
      firstRow.push(nextLightEdgeB)
      secondRow.push(nextLightEdgeA)
    }
    const cornerKey = nextLight[1]
      .filter((value) => value != previousKey)
      .find((key) => cornersKeys.includes(key))

    if (cornerKey) {
      firstRow.push(cornerKey)
      const otherLight = nextLight[1].filter((value) => value != cornerKey && value != previousKey)[0]
      secondRow.push(otherLight)
      keepLooking = false

      const [,edges] = corners[cornersKeys.indexOf(cornerKey)]
      secondRow.push(edges.filter((cornerEdgeKey) => !firstRow.includes(cornerEdgeKey))[0])
    }

    previousKey = nextKey
  }

  const gridWidth = firstRow.length
  const midX = Math.floor(gridWidth / 2)

  const theRestOfTheRows: number[][] = [firstRow, secondRow]

  let i = 2
  while (i < gridWidth) {
    theRestOfTheRows.push([])
    // console.log(theRestOfTheRows)
    for (let j = 0; j < theRestOfTheRows[i - 1].length; j++) {
      const lightKey = theRestOfTheRows[i - 1][j]
      const lightConnections: number[] = allConnections.get(lightKey)

      const existingConnections = [theRestOfTheRows[i - 2][j]] // above
      if (j > 0) {
        // left
        existingConnections.push(theRestOfTheRows[i - 1][j - 1])
      }
      if (j < theRestOfTheRows[i - 1].length) {
        // right
        existingConnections.push(theRestOfTheRows[i - 1][j + 1])
      }
      const notAlreadyPlaced = lightConnections.filter((connectionKey) => !existingConnections.includes(connectionKey))
      if (notAlreadyPlaced.length > 1) {
        console.log(`theRestOfTheRows[i - 2]: ${theRestOfTheRows[i - 2]}`)
        console.log(`theRestOfTheRows[i - 1]: ${theRestOfTheRows[i - 1]}`)
        console.log(`theRestOfTheRows[i]: ${theRestOfTheRows[i]}`)
        console.log(
          `WTFO lightKey: ${lightKey} => lightConnections: ${allConnections.get(
            lightKey,
          )} => existingConnections: ${existingConnections} => notAlreadyPlaced: ${notAlreadyPlaced}`,
        )
      }
      const next = notAlreadyPlaced[0]
      theRestOfTheRows[i].push(next)
    }
    i++
  }
  // console.log(theRestOfTheRows.length)
  // console.log(theRestOfTheRows[0])
  // console.log(theRestOfTheRows[1])
  // console.log(theRestOfTheRows[2])
  // console.log(theRestOfTheRows[theRestOfTheRows.length - 2].length)
  // console.log(theRestOfTheRows[theRestOfTheRows.length - 1])
  return theRestOfTheRows[midX][midX]
}

export const part2 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  return
}

export const exampleInputPart1 = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`
export const exampleInputPart2 = ``
