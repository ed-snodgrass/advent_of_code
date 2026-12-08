
export const parseInput = (rawInput: string): string[] => {
  return rawInput.trim().split('\n')
}

export function findInstructionForBarcode(barcode: string) {
  const chars = [...barcode]
  const uniqueChars = Array.from(new Set(chars.filter(char => char !== '?')))
  const fallback = chars.find((char) => char !== '?')
  if (fallback === undefined) return 'r'

  if (!chars.includes('?')) {
    if (chars.length === uniqueChars.length) {
      return chars.join('')
    }
  }

  for (let size = 1; size < chars.length; size++) {
    const unit: Array<string | undefined> = Array(size).fill(undefined)
    let fits = true

    for (let i = 0; i < chars.length; i++) {
      const char = chars[i]
      if (char === '?') continue

      const slot = i % size
      if (unit[slot] !== undefined && unit[slot] !== char) {
        fits = false
        break
      }
      unit[slot] = char
    }

    if (fits) {
      return unit.map((char) => char ?? fallback).join('')
    }
  }

  return barcode.replace(/\?/g, fallback)
}

export const part1 = (rawInput: string): any => {
  const input = parseInput(rawInput)

  return input.reduce((acc, value) => {
    const instruction = findInstructionForBarcode(value)
    if (instruction?.length) {
      return acc + (instruction ? instruction.length : 0)
    } else {
      return acc
    }
  }, 0)
}

export const part2 = (rawInput: string): any => {
  const input = parseInput(rawInput)
  return
}

export const exampleInputPart1 = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`
export const exampleInputPart2 = ``
