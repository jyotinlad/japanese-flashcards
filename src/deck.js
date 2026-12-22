export function parseWords(raw) {
  return raw
    .split('\n')
    .map((line) => {
      const comma = line.indexOf(',')
      if (comma === -1) return null
      const english = line.slice(0, comma).trim()
      const japanese = line.slice(comma + 1).trim()
      return english && japanese ? { english, japanese } : null
    })
    .filter(Boolean)
}

export function shuffle(items, random = Math.random) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
