import { useRef } from 'react'

function DraggableItem({
  item,
  position,
  onDragMove,
  onDragRelease,
  onDragStateChange,
  registerNode,
  children,
  isActive,
  isDragging,
}) {
  const dragStateRef = useRef({
    pointerId: null,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  })

  const handlePointerDown = (event) => {
    event.preventDefault()
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    onDragStateChange(item.id, true)
  }

  const handlePointerMove = (event) => {
    if (dragStateRef.current.pointerId !== event.pointerId) {
      return
    }

    const dragContainer = event.currentTarget.offsetParent
    if (!dragContainer) {
      return
    }

    const bounds = dragContainer.getBoundingClientRect()
    const diffX = event.clientX - dragStateRef.current.startX
    const diffY = event.clientY - dragStateRef.current.startY

    const nextX = dragStateRef.current.originX + (diffX / bounds.width) * 100
    const nextY = dragStateRef.current.originY + (diffY / bounds.height) * 100

    onDragMove(item.id, {
      x: Math.min(92, Math.max(8, nextX)),
      y: Math.min(84, Math.max(14, nextY)),
    })
  }

  const handlePointerUp = (event) => {
    if (dragStateRef.current.pointerId !== event.pointerId) {
      return
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    dragStateRef.current.pointerId = null
    onDragStateChange(item.id, false)
    onDragRelease(item.id)
  }

  return (
    <div
      ref={(node) => registerNode(item.id, node)}
      className={`scene-item draggable-item ${isActive ? 'is-active' : ''} ${isDragging ? 'is-dragging' : ''}`}
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
      title={item.label}
      aria-label={item.label}
      data-label={item.label}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      data-item-id={item.id}
    >
      {children}
    </div>
  )
}

export default DraggableItem
