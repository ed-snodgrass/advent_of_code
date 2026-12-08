
export const parseInput = (rawInput: string): any => {
  const lines = rawInput.trim().split('][').map(button => button.replace(/[\[\]]/g, ''))

  return lines
}


export const calculateButtonPresses = (...buttons: [string, ...string[]]) => {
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
      result = +`${result}`.replace(new RegExp(A, 'g'), B)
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
  return result
}


export const part1 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  return
}

export const part2 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  return
}

export const exampleInputPart1 = `[9][*9][/2][1->9][oct][bksp]`
export const exampleInputPart2 = ``
