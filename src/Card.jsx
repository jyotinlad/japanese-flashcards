import { useRef, useState } from 'react'

const SWIPE_THRESHOLD_PX = 60
const CLICK_SLOP_PX = 10 // movement still counted as a click
const EDGE_FRACTION = 0.25 // share of the card width that is clickable on each side

export default function Card({
  children,
  onForward,
  onBack,
  canForward,
  canBack,
}) {
  const startX = useRef(null)
  const [offset, setOffset] = useState(0)

  const onPointerDown = (event) => {
    // Capturing the pointer on a button would swallow its click.
    if (event.button !== 0 || event.target.closest('button')) return
    startX.current = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event) => {
    if (startX.current !== null) setOffset(event.clientX - startX.current)
  }

  const reset = () => {
    startX.current = null
    setOffset(0)
  }

  const onPointerUp = (event) => {
    if (startX.current === null) return
    const distance = event.clientX - startX.current
    reset()
    if (distance <= -SWIPE_THRESHOLD_PX) onForward()
    else if (distance >= SWIPE_THRESHOLD_PX) onBack()
    else if (Math.abs(distance) <= CLICK_SLOP_PX) {
      const { left, width } = event.currentTarget.getBoundingClientRect()
      const position = (event.clientX - left) / width
      if (position <= EDGE_FRACTION) onBack()
      else if (position >= 1 - EDGE_FRACTION) onForward()
    }
  }

  return (
    <div
      className={offset ? 'card dragging' : 'card'}
      style={{ transform: `translateX(${offset}px) rotate(${offset / 25}deg)` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={reset}
    >
      <div className="face">{children}</div>
      {canBack && <span className="edge left" aria-hidden="true">‹</span>}
      {canForward && <span className="edge right" aria-hidden="true">›</span>}
    </div>
  )
}
