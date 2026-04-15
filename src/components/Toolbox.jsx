function Toolbox({ items, pointerHandlers, onItemPointerDown }) {
  return (
    <aside className="toolbox-panel" aria-label="ארגז כלים">
      <h3 className="glass-panel-title toolbox-title">ארגז כלים</h3>
      <div className="toolbox-items">
        {items.map((item) => (
          <button
            key={item.id}
            className="toolbox-item"
            onPointerDown={(event) => onItemPointerDown(event, item)}
            onPointerMove={pointerHandlers.onPointerMove}
            onPointerUp={pointerHandlers.onPointerUp}
            onPointerCancel={pointerHandlers.onPointerCancel}
            aria-label={item.id}
          >
            <img
              className={`toolbox-item-image ${item.size ?? 'medium'}`}
              src={item.image}
              alt=""
              draggable={false}
            />
          </button>
        ))}
      </div>
    </aside>
  )
}

export default Toolbox
