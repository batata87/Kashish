import { useRef } from 'react'

export function usePointerDrag({
  itemId,
  position,
  onDragStart,
  onDragMove,
  onDragEnd,
  clamp = { minX: 8, maxX: 92, minY: 12, maxY: 86 },
}) {
  const dragStateRef = useRef({
    pointerId: null,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  })

  const handlePointerDown = (event) => {
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    onDragStart(itemId)
  }

  const handlePointerMove = (event) => {
    if (dragStateRef.current.pointerId !== event.pointerId) return

    const stage = event.currentTarget.offsetParent
    if (!stage) return

    const bounds = stage.getBoundingClientRect()
    const dx = event.clientX - dragStateRef.current.startX
    const dy = event.clientY - dragStateRef.current.startY

    const nextX = dragStateRef.current.originX + (dx / bounds.width) * 100
    const nextY = dragStateRef.current.originY + (dy / bounds.height) * 100

    onDragMove(itemId, {
      x: Math.min(clamp.maxX, Math.max(clamp.minX, nextX)),
      y: Math.min(clamp.maxY, Math.max(clamp.minY, nextY)),
    })
  }

  const handlePointerUp = (event) => {
    if (dragStateRef.current.pointerId !== event.pointerId) return
    event.currentTarget.releasePointerCapture(event.pointerId)
    dragStateRef.current.pointerId = null
    onDragEnd(itemId)
  }

  return {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
    onPointerCancel: handlePointerUp,
  }
}
