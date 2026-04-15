function DropZone({ item, isActive, registerNode }) {
  return (
    <div
      ref={(node) => registerNode(item.id, node)}
      className={`scene-item drop-zone ${isActive ? 'is-active' : ''}`}
      style={{
        left: `${item.position.x}%`,
        top: `${item.position.y}%`,
        width: `${item.width ?? 16}%`,
        height: `${item.height ?? 16}%`,
      }}
      data-item-id={item.id}
      aria-hidden="true"
    />
  )
}

export default DropZone
