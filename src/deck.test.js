import { describe, expect, it } from 'vitest'
import raw from '../words.txt?raw'
import { parseWords, shuffle } from './deck.js'

describe('parseWords', () => {
  it('splits on the first comma and skips blank lines', () => {
    expect(parseWords('Yes, Hai\r\n\nHi, Yo, there\n')).toEqual([
      { english: 'Yes', japanese: 'Hai' },
      { english: 'Hi', japanese: 'Yo, there' },
    ])
  })

  it('reads every line of words.txt', () => {
    expect(parseWords(raw)).toHaveLength(21)
  })
})

describe('shuffle', () => {
  it('keeps the same items and leaves the input alone', () => {
    const input = [1, 2, 3, 4, 5]
    const result = shuffle(input)
    expect([...result].sort()).toEqual(input)
    expect(input).toEqual([1, 2, 3, 4, 5])
  })
})
