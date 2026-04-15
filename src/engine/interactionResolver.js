export function resolveSceneInteraction({
  rules,
  draggableId,
  matchedTargetId,
}) {
  const matchedRule = rules.find((rule) => {
    if (rule.draggableId !== draggableId) return false
    if (rule.anywhere) return true
    return rule.targetId === matchedTargetId
  })

  return matchedRule?.result ?? null
}
