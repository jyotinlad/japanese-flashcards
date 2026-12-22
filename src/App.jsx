import { useCallback, useEffect, useState } from 'react'
import raw from '../words.txt?raw'
import Card from './Card.jsx'
import { parseWords, shuffle } from './deck.js'

const WORDS = parseWords(raw)
const ADVANCE_DELAY_MS = 1000

export default function App() {
  const [deck, setDeck] = useState(() => shuffle(WORDS))
  const [index, setIndex] = useState(0)
  // 'front': English. 'answer': just revealed, about to advance.
  // 'review': an earlier answer, shown until the user moves on.
  const [face, setFace] = useState('front')
  const finished = index === deck.length
  const revealed = face !== 'front'

  const forward = useCallback(() => {
    if (finished) return
    if (face === 'front') setFace('answer')
    if (face === 'review') {
      setIndex(index + 1)
      setFace('front')
    }
  }, [finished, face, index])

  const back = useCallback(() => {
    if (index === 0) return
    setIndex(index - 1)
    setFace('review')
  }, [index])

  const restart = () => {
    setDeck(shuffle(WORDS))
    setIndex(0)
    setFace('front')
  }

  // Cleanup cancels the pending advance if the user goes back first.
  useEffect(() => {
    if (face !== 'answer') return
    const timer = setTimeout(() => {
      setIndex(index + 1)
      setFace('front')
    }, ADVANCE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [face, index])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') forward()
      if (event.key === 'ArrowRight') back()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [forward, back])

  if (deck.length === 0) return <main>No words found in words.txt.</main>

  return (
    <main>
      <p className="progress">
        {Math.min(index + 1, deck.length)} / {deck.length}
      </p>
      <Card
        key={index}
        onForward={forward}
        onBack={back}
        canForward={!finished}
        canBack={index > 0}
      >
        {finished ? (
          <>
            <p className="english">Finished</p>
            <button type="button" onClick={restart}>
              Start Again
            </button>
          </>
        ) : (
          <>
            <p className="english">{deck[index].english}</p>
            <p className="japanese" aria-live="polite">
              {revealed && deck[index].japanese}
            </p>
          </>
        )}
      </Card>
    </main>
  )
}
