import { useMemo, useState } from 'react'
import DraggableItem from '../components/DraggableItem'
import DropZone from '../components/DropZone'
import { scenes } from '../data/scenes'

const DESKTOP_SNAP_DISTANCE = 17
const MOBILE_SNAP_DISTANCE = 22

function SceneScreen({ character, location, onBack }) {
  const snapDistance =
    typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches
      ? MOBILE_SNAP_DISTANCE
      : DESKTOP_SNAP_DISTANCE

  const scene = scenes[location.id]

  const [positions, setPositions] = useState(() =>
    Object.fromEntries(
      scene.draggables.map((item) => [item.id, { ...item.position }]),
    ),
  )
  const [activeEffects, setActiveEffects] = useState({})
  const [draggingItemId, setDraggingItemId] = useState(null)
  const [hoverTargetId, setHoverTargetId] = useState(null)
  const dropTargets = useMemo(() => scene.dropTargets, [scene.dropTargets])
  const draggableItems = useMemo(() => scene.draggables, [scene.draggables])

  const registerNode = (id, node) => {
    if (!node) return
    node.dataset.itemId = id
  }

  const setEffectForItems = (ids) => {
    setActiveEffects((current) => {
      const next = { ...current }
      ids.forEach((id) => {
        next[id] = true
      })
      return next
    })

    window.setTimeout(() => {
      setActiveEffects((current) => {
        const next = { ...current }
        ids.forEach((id) => {
          delete next[id]
        })
        return next
      })
    }, 420)
  }

  const triggerInteraction = (sourceId, targetId) => {
    setEffectForItems([sourceId, targetId])
  }

  const findClosestTarget = (itemId, currentPosition) => {
    const draggedItem = draggableItems.find((item) => item.id === itemId)
    const allowedTargetIds = draggedItem?.snapTo ?? dropTargets.map((target) => target.id)
    let closestTarget = null

    dropTargets.forEach((target) => {
      if (!allowedTargetIds.includes(target.id)) {
        return
      }
      const distance = Math.hypot(
        currentPosition.x - target.position.x,
        currentPosition.y - target.position.y,
      )
      if (!closestTarget || distance < closestTarget.distance) {
        closestTarget = { ...target, distance }
      }
    })

    return closestTarget
  }

  const handleDragMove = (itemId, position) => {
    setPositions((current) => ({ ...current, [itemId]: position }))

    const closestTarget = findClosestTarget(itemId, position)
    if (closestTarget && closestTarget.distance <= snapDistance + 4) {
      setHoverTargetId(closestTarget.id)
    } else {
      setHoverTargetId(null)
    }
  }

  const handleDragRelease = (itemId) => {
    setHoverTargetId(null)
    const draggedPosition = positions[itemId]
    if (!draggedPosition) return

    const closestTarget = findClosestTarget(itemId, draggedPosition)
    if (!closestTarget) return

    if (closestTarget.distance <= snapDistance) {
      setPositions((current) => ({
        ...current,
        [itemId]: {
          x: closestTarget.snapPosition?.x ?? closestTarget.position.x,
          y: closestTarget.snapPosition?.y ?? closestTarget.position.y,
        },
      }))
    }

    triggerInteraction(itemId, closestTarget.id)
  }

  const handleDragStateChange = (itemId, isDragging) => {
    setDraggingItemId(isDragging ? itemId : null)
  }

  return (
    <section className="screen scene-screen">
      <header className="screen-top-bar">
        <button className="secondary-btn" onClick={onBack}>
          חזרה למפה
        </button>
        <h2>{location.name}</h2>
        <div className="selected-pill">
          <img src={character.image} alt={character.name} />
          <span>{character.name}</span>
        </div>
      </header>

      <div
        className="scene-stage"
        style={{ backgroundImage: `url(${scene.backgroundImage})` }}
      >
        {dropTargets.map((item) => (
          <DropZone
            key={item.id}
            item={item}
            registerNode={registerNode}
            isActive={Boolean(activeEffects[item.id]) || hoverTargetId === item.id}
          />
        ))}

        {draggableItems.map((item) => (
          <DraggableItem
            key={item.id}
            item={item}
            position={positions[item.id]}
            onDragMove={handleDragMove}
            onDragRelease={handleDragRelease}
            onDragStateChange={handleDragStateChange}
            registerNode={registerNode}
            isActive={Boolean(activeEffects[item.id])}
            isDragging={draggingItemId === item.id}
          >
            {item.image && (
              <img
                className={`scene-item-image ${item.size ?? 'medium'}`}
                src={item.image}
                alt={item.label}
                draggable={false}
              />
            )}
          </DraggableItem>
        ))}
      </div>
    </section>
  )
}

export default SceneScreen
