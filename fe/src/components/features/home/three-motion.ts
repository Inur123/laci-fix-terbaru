export function createMotion() {
  return {
    elapsed: 0,
    hoverTime: 0,
    hover: 0,
    hovered: false,
    dragging: false,
    dragYaw: 0,
    dragPitch: 0,
    targetYaw: 0,
    targetPitch: 0,
  }
}

export type Motion = ReturnType<typeof createMotion>

export function advanceMotion(m: Motion, seconds: number, paused: boolean) {
  if (paused) {
    m.hover = 0
    m.dragYaw = m.dragging ? m.targetYaw : 0
    m.dragPitch = m.dragging ? m.targetPitch : 0
    return
  }

  // Cap long frames so restoring a tab never fast-forwards an animation.
  const dt = Math.min(seconds, 0.1)
  const previous = m.hover
  m.hover += ((m.hovered ? 1 : 0) - m.hover) * (1 - Math.exp(-12 * dt))
  m.elapsed += dt
  // Integrate the speed boost, keeping the orbit continuous when hover changes.
  m.hoverTime += (previous + m.hover) * 0.5 * dt

  if (!m.dragging) {
    m.targetYaw *= Math.exp(-3.8 * dt)
    m.targetPitch *= Math.exp(-4.4 * dt)
  }
  const follow = 1 - Math.exp(-(m.dragging ? 24 : 12) * dt)
  m.dragYaw += (m.targetYaw - m.dragYaw) * follow
  m.dragPitch += (m.targetPitch - m.dragPitch) * follow
}

export function frameRate(m: Motion, hero: boolean, mobile: boolean, scrolling: boolean) {
  if (m.dragging) return 60
  if (scrolling) return mobile ? 15 : 20
  if (m.hovered || m.hover > 0.01 || Math.abs(m.dragYaw) + Math.abs(m.dragPitch) > 0.01) return 60
  if (hero && !mobile) return 60
  return 30
}

export function renderSize(width: number, height: number, dpr: number, mobile: boolean) {
  // Preserve the camera aspect even when the larger dimension hits its limit.
  const scale = Math.min(dpr, mobile && height > 100 ? 1.25 : 1.5, 640 / width, 540 / height)
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  }
}
