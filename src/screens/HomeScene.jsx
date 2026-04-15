import { useMemo, useRef, useState } from 'react'
import Toolbox from '../components/Toolbox'
import { homeSceneConfig } from '../data/homeSceneConfig'
import { isWithinProximity } from '../engine/proximity'
import { resolveSceneInteraction } from '../engine/interactionResolver'

function HomeScene({ character, onBack }) {
  const config = homeSceneConfig
  const stageRef = useRef(null)
  const dragRef = useRef({ pointerId: null, itemId: null })
  const [activeClone, setActiveClone] = useState(null)
  const [placedObjectIds, setPlacedObjectIds] = useState({})
  const [resultMessage, setResultMessage] = useState(null)

  const objectsById = useMemo(
    () => Object.fromEntries(config.objects.map((obj) => [obj.id, obj])),
    [config.objects],
  )

  const toStagePosition = (clientX, clientY) => {
    const stage = stageRef.current
    if (!stage) return { x: 0, y: 0 }
    const bounds = stage.getBoundingClientRect()
    return {
      x: ((clientX - bounds.left) / bounds.width) * 100,
      y: ((clientY - bounds.top) / bounds.height) * 100,
    }
  }

  const handleItemPointerDown = (event, item) => {
    event.preventDefault()
    dragRef.current = { pointerId: event.pointerId, itemId: item.id }
    setActiveClone({
      id: item.id,
      image: item.image,
      size: item.size,
      position: toStagePosition(event.clientX, event.clientY),
    })
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleItemPointerMove = (event) => {
    if (dragRef.current.pointerId !== event.pointerId) return
    const position = toStagePosition(event.clientX, event.clientY)
    setActiveClone((current) => (current ? { ...current, position } : null))
  }

  const handleItemPointerUp = (event) => {
    if (dragRef.current.pointerId !== event.pointerId || !activeClone) return

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    dragRef.current = { pointerId: null, itemId: null }

    const matchedTargetId = isWithinProximity(activeClone.position, config.centerTarget)
      ? config.centerTarget.id
      : null

    const interaction = resolveSceneInteraction({
      rules: config.interactionRules,
      draggableId: activeClone.id,
      matchedTargetId,
    })

    if (interaction?.placeObjectId && objectsById[interaction.placeObjectId]) {
      setPlacedObjectIds((current) => ({
        ...current,
        [interaction.placeObjectId]: true,
      }))
    }

    if (interaction?.floatingText) {
      setResultMessage(interaction.floatingText)
      window.setTimeout(() => setResultMessage(null), interaction.floatingTextDurationMs ?? 5000)
    }

    setActiveClone(null)
  }

  return (
    <section className="screen scene-screen">
      <header className="screen-top-bar">
        <button className="secondary-btn" onClick={onBack}>
          חזרה למפה
        </button>
        <h2>{config.title}</h2>
        <div className="selected-pill">
          <img src={character.image} alt={character.name} />
          <span>{character.name}</span>
        </div>
      </header>

      <div
        ref={stageRef}
        className="scene-stage"
        style={{ backgroundImage: `url(${config.backgroundImage})` }}
      >
        <Toolbox
          items={config.toolboxItems}
          onItemPointerDown={handleItemPointerDown}
          pointerHandlers={{
            onPointerMove: handleItemPointerMove,
            onPointerUp: handleItemPointerUp,
            onPointerCancel: handleItemPointerUp,
          }}
        />

        <div
          className="drop-center-panel"
          style={{
            left: `${config.centerTarget.position.x}%`,
            top: `${config.centerTarget.position.y}%`,
          }}
        >
          תגרור לכאן
        </div>

        <aside className="result-panel" aria-label="תוצרים">
          <h3 className="glass-panel-title result-title">תוצרים</h3>
          <div className="result-panel-items">
            {config.objects.map((obj) =>
              placedObjectIds[obj.id] ? (
                <img
                  key={obj.id}
                  className={`result-item-image ${obj.size ?? 'medium'}`}
                  src={obj.image}
                  alt=""
                />
              ) : null,
            )}
          </div>
          {resultMessage && <p className="result-panel-message">{resultMessage}</p>}
        </aside>

        {activeClone && (
          <div
            className="scene-item draggable-item is-dragging scene-clone"
            style={{
              left: `${activeClone.position.x}%`,
              top: `${activeClone.position.y}%`,
            }}
          >
            <img
              className={`scene-item-image ${activeClone.size ?? 'medium'}`}
              src={activeClone.image}
              alt=""
              draggable={false}
            />
          </div>
        )}

      </div>
    </section>
  )
}

export default HomeScene
