import { useMemo, useState } from 'react'
import Character from '../components/Character'
import DraggableItem from '../components/DraggableItem'
import DropZone from '../components/DropZone'
import { scenes } from '../data/scenes'

const SNAP_DISTANCE = 17

function SceneScreen({ character, location, onBack, onExit }) {
  const scene = scenes[location.id]

  const [positions, setPositions] = useState(() =>
    Object.fromEntries(
      scene.items.map((item) => [item.id, { ...item.position }]),
    ),
  )
  const [activeEffects, setActiveEffects] = useState({})
  const dropTargets = useMemo(
    () => scene.items.filter((item) => item.dropTarget),
    [scene.items],
  )

  const draggableItems = useMemo(
    () => scene.items.filter((item) => item.draggable),
    [scene.items],
  )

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

  const commitDrag = (itemId, position, didRelease = false) => {
    if (position) {
      setPositions((current) => ({ ...current, [itemId]: position }))
      return
    }

    if (!didRelease) {
      return
    }

    const draggedPosition = positions[itemId]
    if (!draggedPosition) {
      return
    }

    let closestTarget = null

    dropTargets.forEach((target) => {
      if (target.id === itemId) {
        return
      }

      const targetPosition = positions[target.id]
      if (!targetPosition) {
        return
      }

      const distance = Math.hypot(
        draggedPosition.x - targetPosition.x,
        draggedPosition.y - targetPosition.y,
      )

      if (!closestTarget || distance < closestTarget.distance) {
        closestTarget = { id: target.id, distance, position: targetPosition }
      }
    })

    if (!closestTarget) {
      return
    }

    if (closestTarget.distance <= SNAP_DISTANCE) {
      setPositions((current) => ({
        ...current,
        [itemId]: {
          x: closestTarget.position.x - 3.5,
          y: closestTarget.position.y - 4,
        },
      }))
    }

    triggerInteraction(itemId, closestTarget.id)
  }

  return (
    <section className="screen scene-screen">
      <header className="screen-top-bar">
        <button className="secondary-btn" onClick={onBack}>
          חזרה למפה
        </button>
        <h2>{location.name}</h2>
        <button className="secondary-btn" onClick={onExit}>
          איפוס סצנה
        </button>
      </header>

      <p className="scene-ambience">{scene.ambience}</p>

      <div className="scene-stage" style={{ background: scene.background }}>
        {dropTargets.map((item) => (
          <DropZone
            key={item.id}
            item={item}
            registerNode={registerNode}
            isActive={Boolean(activeEffects[item.id])}
          >
            <span className="scene-emoji">{item.emoji}</span>
            <span>{item.label}</span>
          </DropZone>
        ))}

        {draggableItems.map((item) => (
          <DraggableItem
            key={item.id}
            item={item}
            position={positions[item.id]}
            onDragEnd={commitDrag}
            registerNode={registerNode}
            isActive={Boolean(activeEffects[item.id])}
          >
            <span className="scene-emoji">{item.emoji}</span>
            <span>{item.label}</span>
          </DraggableItem>
        ))}

        <Character character={character} />
      </div>
    </section>
  )
}

export default SceneScreen
