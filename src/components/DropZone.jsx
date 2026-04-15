function DropZone({ item, isActive, registerNode, children }) {
  return (
    <div
      ref={(node) => registerNode(item.id, node)}
      className={`scene-item drop-zone ${isActive ? 'is-active' : ''}`}
      style={{
        left: `${item.position.x}%`,
        top: `${item.position.y}%`,
      }}
      data-item-id={item.id}
    >
      {children}
    </div>
  )
}

export default DropZone
