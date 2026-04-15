export function findClosestDropTarget(point, dropTargets) {
  let closest = null

  dropTargets.forEach((target) => {
    const distance = Math.hypot(point.x - target.position.x, point.y - target.position.y)
    if (!closest || distance < closest.distance) {
      closest = { ...target, distance }
    }
  })

  return closest
}

export function isWithinProximity(point, target, fallbackRadius = 12) {
  const radius = target.radius ?? fallbackRadius
  return Math.hypot(point.x - target.position.x, point.y - target.position.y) <= radius
}
