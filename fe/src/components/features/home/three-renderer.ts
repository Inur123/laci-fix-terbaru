import { WebGLRenderer } from "three"
import { buildIsoModel, type IsoModelInstance, type IsoModelKind } from "./three-iso-models"
import { disposeSharedTextures } from "./three-iso-primitives"
import { advanceMotion, createMotion, frameRate, type Motion } from "./three-motion"

type Surface = OffscreenCanvas | HTMLCanvasElement
type Slot = {
  kind: IsoModelKind
  accent: string
  canvas: Surface
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D
  model?: IsoModelInstance
  motion: Motion
  visible: boolean
  nearby: boolean
  dirty: boolean
  last: number
  next: number
  rate: number
}

export type StageMessage =
  | { type: "add"; kind: IsoModelKind; accent: string; canvas: Surface }
  | { type: "size"; kind: IsoModelKind; width: number; height: number }
  | { type: "nearby" | "visible" | "hover"; kind: IsoModelKind; value: boolean }
  | { type: "drag"; kind: IsoModelKind; yaw: number; pitch: number; active: boolean }
  | { type: "settings"; mobile: boolean; paused: boolean; hidden: boolean; scrolling: boolean }

export type StageResult =
  | { type: "ready" | "unavailable" }
  | { type: "painted"; kind: IsoModelKind }

export function createStage(surface: Surface, report: (event: StageResult) => void) {
  const renderer = new WebGLRenderer({ canvas: surface, alpha: true, antialias: true })
  renderer.autoClear = false
  renderer.setScissorTest(true)
  const slots = new Map<IsoModelKind, Slot>()
  let mobile = false
  let paused = false
  let hidden = false
  let scrolling = false
  let disposed = false
  let frame: number | null = null

  function schedule() {
    if (!disposed && !hidden && frame === null) frame = requestAnimationFrame(draw)
  }

  function paint(slot: Slot, now: number, fps: number) {
    const { canvas, ctx, motion } = slot
    const first = !slot.model
    if (!slot.model) {
      slot.model = buildIsoModel(slot.kind, slot.accent, () => {
        slot.dirty = true
        schedule()
      })
    }
    const model = slot.model
    const { width, height } = canvas
    if (width > surface.width || height > surface.height) {
      renderer.setSize(Math.max(width, surface.width), Math.max(height, surface.height), false)
    }

    const y = surface.height - height
    renderer.setViewport(0, y, width, height)
    renderer.setScissor(0, y, width, height)
    renderer.clear(true, true, false)
    const aspect = width / height
    if (first || model.camera.aspect !== aspect) {
      model.camera.aspect = aspect
      if (slot.kind === "hero-hub") model.camera.zoom = Math.min(1, aspect / 1.1)
      model.camera.updateProjectionMatrix()
    }

    advanceMotion(motion, slot.last ? (now - slot.last) / 1000 : 0, paused)
    model.update(motion)
    renderer.render(model.scene, model.camera)
    ctx.drawImage(surface, 0, 0, width, height, 0, 0, width, height)
    if (first) report({ type: "painted", kind: slot.kind })
    slot.dirty = false
    slot.last = now
    const interval = 1000 / fps
    const late = now - slot.next
    slot.next = (slot.rate === fps && Math.abs(late) < interval ? slot.next : now) + interval
    slot.rate = fps
  }

  function draw(now: number) {
    frame = null
    if (disposed || hidden) return
    let pending = false
    let built = false
    for (const slot of slots.values()) {
      // Prepare one still just outside the viewport. Animate only visible models.
      if (!slot.visible && !(slot.nearby && slot.dirty)) continue
      if (paused && !slot.dirty) continue
      if (slot.canvas.width < 2 || slot.canvas.height < 2) continue
      if (!slot.model && built) {
        pending = true
        continue
      }
      if (!paused && slot.visible) pending = true
      const fps = frameRate(slot.motion, slot.kind === "hero-hub", mobile, scrolling)
      if (!slot.dirty && slot.rate === fps && now + 1 < slot.next) continue
      if (!slot.model) built = true
      paint(slot, now, fps)
    }
    if (pending) schedule()
  }

  function send(event: StageMessage) {
    if (event.type === "settings") {
      if (hidden !== event.hidden || paused !== event.paused) {
        for (const slot of slots.values()) {
          slot.last = slot.next = 0
          slot.dirty = true
        }
      }
      mobile = event.mobile
      paused = event.paused
      scrolling = event.scrolling
      hidden = event.hidden
      if (hidden && frame !== null) {
        cancelAnimationFrame(frame)
        frame = null
      }
      schedule()
      return
    }
    if (event.type === "add") {
      const { kind, accent, canvas } = event
      const ctx = canvas.getContext("2d")
      if (!ctx || !("drawImage" in ctx)) throw new Error("Canvas 2D unavailable")
      slots.set(kind, {
        kind, accent, canvas, ctx, motion: createMotion(),
        visible: false, nearby: false, dirty: true, last: 0, next: 0, rate: 0,
      })
      return
    }
    const slot = slots.get(event.kind)
    if (!slot) return
    const m = slot.motion
    switch (event.type) {
      case "size":
        if (slot.canvas.width === event.width && slot.canvas.height === event.height) return
        slot.canvas.width = event.width
        slot.canvas.height = event.height
        // Copy also replaces transparent pixels, without a second clear pass.
        slot.ctx.globalCompositeOperation = "copy"
        slot.dirty = true
        break
      case "nearby":
        slot.nearby = event.value
        break
      case "visible":
        slot.visible = event.value
        slot.last = slot.next = 0
        if (!event.value) {
          m.hovered = m.dragging = false
          m.hover = m.dragYaw = m.dragPitch = m.targetYaw = m.targetPitch = 0
        }
        break
      case "hover":
        m.hovered = event.value
        break
      case "drag":
        m.dragging = event.active
        m.targetYaw = event.yaw
        m.targetPitch = event.pitch
        if (paused) slot.dirty = true
        break
    }
    schedule()
  }

  function lost() {
    report({ type: "unavailable" })
  }
  surface.addEventListener("webglcontextlost", lost)
  return {
    send,
    dispose() {
      disposed = true
      if (frame !== null) cancelAnimationFrame(frame)
      surface.removeEventListener("webglcontextlost", lost)
      for (const slot of slots.values()) slot.model?.dispose()
      slots.clear()
      disposeSharedTextures()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
