export const parseInput = (rawInput: string): any => {
  return rawInput
    .trim()
    .replaceAll(' ', '')
    .split('][')
    .map((button) => button.replace(/[\[\]]/g, ''))
}

export const createAllPossibleCombosAtLengthThree = (buttons: string[]): string[][] => {
  const combos: [string, string, string][] = []

  for (let i = 0; i < buttons.length; i++) {
    for (let j = 0; j < buttons.length; j++) {
      for (let k = 0; k < buttons.length; k++) {
        combos.push([buttons[i], buttons[j], buttons[k]])
      }
    }
  }
  // console.log(combos)
  return combos
}

export const calculateButtonPresses = (buttons: string[]) => {
  let result = 0
  buttons.forEach((button) => {
    if (/^\d+$/.test(button)) {
      //[A]
      if (result === 0) {
        result = +button
      } else {
        result = +`${result}${button}`
      }
    } else if (/^\*\d+$/.test(button)) {
      //[*A]
      result = result * +`${button.replace(/\*/, '')}`
    } else if (/^\/\d+$/.test(button)) {
      //[/A]
      result = Math.floor(result / +`${button.replace(/\//, '')}`)
    } else if (button.includes('->')) {
      //[A->B]
      const [A, B] = button.split('->')
      result = +`${result}`.replaceAll(A, B)
    } else if (button === 'oct') {
      //[oct]
      result = +`${result.toString(8)}`
    } else if (button === 'bksp') {
      //[bksp]
      if (`${result}`.length === 1) {
        result = 0
      } else {
        const stringResult = result.toString()
        result = +stringResult.slice(0, stringResult.length - 1)
      }
    }
  })
  // console.log(`Buttons: ${buttons} => ${result}`)
  return result
}

export const part1 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  const combos = createAllPossibleCombosAtLengthThree(input)
  const results: number[] = []
  combos.forEach((combo: string[]) => {
    results.push(calculateButtonPresses(combo))
  })
  const uniqueResults = Array.from(new Set(results))
  console.log(uniqueResults)
  // console.log(uniqueResults.sort((a, b) => a - b))
  return uniqueResults.reduce((acc, value) => {
    return acc + value
  }, 0)
}

export const part2 = (rawInput: string): any => {
  const input: string[] = parseInput(rawInput)
  const combos = input.map((button) => [button])
  const results = new Map<string, number>()
  let routesToCheck: string[] = []

  combos.forEach((combo: string[]) => {
    const valueForPresses = calculateButtonPresses(combo)
    if (valueForPresses && !Array.from(results.values()).includes(valueForPresses)) {
      const key = combo.join('|')
      results.set(key, valueForPresses)
      routesToCheck.push(key)
    }
  })

  do {
    const newRoutes: string[] = []
    routesToCheck.forEach(key => {
      input.forEach(button => {
        const newKey = `${key}|${button}`
        const valueForPresses = calculateButtonPresses(newKey.split('|'))
        if (valueForPresses && !Array.from(results.values()).includes(valueForPresses) && valueForPresses.toString().length <= 4) {
          newRoutes.push(newKey)
          results.set(newKey, valueForPresses)
        }
      })
    })

    routesToCheck = newRoutes
  } while (routesToCheck.length)


  return Array.from(results.values()).reduce((acc, value) => {
  // return Array.from(new Set(results.values())).reduce((acc, value) => {
    return acc + value
  }, 0)
}

export const exampleInputPart1 = `[9] [*9] [/2] [1->9] [oct] [bksp]`
