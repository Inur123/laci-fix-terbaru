"use client"

import * as React from "react"
import Image from "next/image"
import {
  Archive, BookOpen, CalendarDays, ChartColumn, ClipboardList,
  Contact, FileText, FolderOpen, LockKeyhole, Mail, Orbit, ScanQrCode,
  Send, Stamp, Users,
} from "lucide-react"
import type { IsoModelKind } from "./three-iso-models"
import type { StageMessage, StageResult } from "./three-renderer"
import { renderSize } from "./three-motion"
import { cn } from "@/lib/utils"

type SendMessage = (event: StageMessage) => void

function bindDrag(host: HTMLElement, send: SendMessage, signal: AbortSignal) {
  let start: { id: number; x: number; y: number } | null = null
  let active = false
  let yaw = 0
  let pitch = 0

  function rotate() {
    send({ type: "drag", kind: "hero-hub", yaw, pitch, active })
  }

  function release() {
    start = null
    if (!active) return
    active = false
    rotate()
    yaw = pitch = 0
  }

  host.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return
    start = { id: e.pointerId, x: e.clientX, y: e.clientY }
    if (e.pointerType !== "touch") host.setPointerCapture(e.pointerId)
  }, { signal })
  host.addEventListener("pointermove", (e) => {
    if (!start || e.pointerId !== start.id) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    // Leave vertical swipes to native scrolling, even when they start on the cabinet.
    if (!active && e.pointerType === "touch") {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 7) return
      if (Math.abs(dy) >= Math.abs(dx)) {
        start = null
        return
      }
      host.setPointerCapture(e.pointerId)
    }
    active = true
    yaw = Math.max(-1.4, Math.min(1.4, dx * 0.011))
    pitch = Math.max(-0.45, Math.min(0.45, dy * 0.008))
    rotate()
  }, { signal, passive: true })
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) {
    host.addEventListener(event, release, { signal })
  }
  host.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    active = true
    yaw = event.key === "ArrowLeft" ? -0.8 : 0.8
    rotate()
  }, { signal })
  host.addEventListener("keyup", release, { signal })
  host.addEventListener("blur", release, { signal })
}

function connectViews(
  views: Map<IsoModelKind, HTMLElement>,
  send: SendMessage,
  offscreen: boolean,
  signal: AbortSignal,
  initiallyPaused: boolean
) {
  const compact = window.matchMedia("(max-width: 767px), (pointer: coarse)")
  let paused = initiallyPaused
  let scrolling = false
  let scrollTimer = 0

  function settings() {
    send({ type: "settings", mobile: compact.matches, paused, hidden: document.hidden, scrolling })
  }
  settings()
  document.addEventListener("visibilitychange", settings, { signal })
  window.addEventListener("scroll", () => {
    if (!scrolling) {
      scrolling = true
      settings()
    }
    clearTimeout(scrollTimer)
    scrollTimer = window.setTimeout(() => {
      scrolling = false
      settings()
    }, 125)
  }, { passive: true, signal })

  const observe = (type: "nearby" | "visible", rootMargin: string) =>
    new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const kind = target.getAttribute("data-iso-model") as IsoModelKind
        send({ type, kind, value: isIntersecting })
      }
    }, { rootMargin })
  const nearby = observe("nearby", "180px 0px")
  const visible = observe("visible", "0px")
  const resize = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      const kind = target.getAttribute("data-iso-model") as IsoModelKind
      const size = renderSize(contentRect.width, contentRect.height, window.devicePixelRatio, compact.matches)
      send({ type: "size", kind, ...size })
    }
  })

  compact.addEventListener("change", () => {
    settings()
    for (const host of views.values()) {
      resize.unobserve(host)
      resize.observe(host)
    }
  }, { signal })

  signal.addEventListener("abort", () => {
    clearTimeout(scrollTimer)
    nearby.disconnect()
    visible.disconnect()
    resize.disconnect()
    for (const host of views.values()) {
      host.querySelector("canvas")?.remove()
      delete host.dataset.painted
    }
  })

  for (const [kind, host] of views) {
    // A transferred canvas cannot be transferred again after a remount or worker failure.
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 1
    canvas.dataset.renderer = offscreen ? "worker" : "main"
    canvas.className = "pointer-events-none block h-full w-full"
    canvas.setAttribute("aria-hidden", "true")
    host.append(canvas)
    send({
      type: "add", kind, accent: host.dataset.accent!,
      canvas: offscreen ? canvas.transferControlToOffscreen() : canvas,
    })
    nearby.observe(host)
    visible.observe(host)
    resize.observe(host)
    const card = host.closest<HTMLElement>("[data-iso-card]") ?? host
    const hover = (value: boolean) => send({ type: "hover", kind, value })
    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "touch") hover(true)
    }, { signal })
    card.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "touch") hover(false)
    }, { signal })
    card.addEventListener("focusin", (e) => {
      if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) hover(true)
    }, { signal })
    card.addEventListener("focusout", () => hover(false), { signal })
    if (kind === "hero-hub") {
      bindDrag(host, send, signal)
    } else {
      // A pan is cancelled by the browser before pointerup, so only taps animate.
      let tapTimer = 0
      card.addEventListener("pointerup", (e) => {
        if (e.pointerType !== "touch") return
        hover(true)
        clearTimeout(tapTimer)
        tapTimer = window.setTimeout(() => hover(false), 480)
      }, { signal })
      signal.addEventListener("abort", () => clearTimeout(tapTimer))
    }
  }
  return (value: boolean) => {
    paused = value
    settings()
  }
}

export function useThreeStage() {
  const root = React.useRef<HTMLDivElement>(null)
  const togglePause = React.useRef<(() => void) | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [available, setAvailable] = React.useState(true)

  React.useEffect(() => {
    const views = new Map<IsoModelKind, HTMLElement>()
    root.current?.querySelectorAll<HTMLElement>("[data-iso-model]").forEach((element) => {
      views.set(element.dataset.isoModel as IsoModelKind, element)
    })
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let stopped = reduced.matches
    let disposed = false
    let worker: Worker | undefined
    let local: ReturnType<typeof import("./three-renderer").createStage> | undefined
    let controller = new AbortController()
    let usingLocal = false
    let pause: ((value: boolean) => void) | null = null

    function changePause(value: boolean) {
      stopped = value
      setPaused(value)
      pause?.(value)
    }
    togglePause.current = () => changePause(!stopped)
    const onMotionChange = () => changePause(reduced.matches)
    onMotionChange()
    reduced.addEventListener("change", onMotionChange)

    function disconnect() {
      controller.abort()
      worker?.terminate()
      worker = undefined
      local?.dispose()
      local = undefined
      pause = null
    }

    function report(event: StageResult) {
      if (disposed) return
      if (event.type === "painted") {
        views.get(event.kind)?.setAttribute("data-painted", "")
      } else if (event.type === "unavailable") {
        void fallback()
      }
    }

    async function fallback() {
      if (disposed) return
      disconnect()
      if (usingLocal) {
        setAvailable(false)
        return
      }
      usingLocal = true
      try {
        const { createStage } = await import("./three-renderer")
        if (disposed) return
        controller = new AbortController()
        local = createStage(document.createElement("canvas"), report)
        pause = connectViews(views, local.send, false, controller.signal, stopped)
      } catch {
        disconnect()
        setAvailable(false)
      }
    }

    try {
      if (typeof OffscreenCanvas === "undefined" || !HTMLCanvasElement.prototype.transferControlToOffscreen) {
        void fallback()
      } else {
        const thread = new Worker(new URL("./three-stage.worker.ts", import.meta.url), { type: "module" })
        worker = thread
        thread.onerror = () => {
          if (worker === thread) void fallback()
        }
        thread.onmessage = ({ data }: MessageEvent<StageResult>) => {
          if (disposed || worker !== thread) return
          if (data.type !== "ready") return report(data)
          const send: SendMessage = (message) => {
            if (message.type === "add") thread.postMessage(message, [message.canvas as OffscreenCanvas])
            else thread.postMessage(message)
          }
          try {
            pause = connectViews(views, send, true, controller.signal, stopped)
          } catch {
            void fallback()
          }
        }
      }
    } catch {
      void fallback()
    }
    return () => {
      disposed = true
      togglePause.current = null
      reduced.removeEventListener("change", onMotionChange)
      disconnect()
    }
  }, [])

  return { root, paused, available, toggle: () => togglePause.current?.() }
}

const previews = {
  "calendar-flip": CalendarDays, "member-cards": Contact, "vault-lockers": Archive,
  "mail-envelope": Mail, "paper-plane": Send, "pac-nodes": Users,
  "agenda-blocks": CalendarDays, "chart-bars": ChartColumn, padlock: LockKeyhole,
  "qr-scanner": ScanQrCode, "res-surat": FileText, "res-makesta": BookOpen,
  "res-logo": Orbit, "res-peraturan": BookOpen, "res-sp": Stamp,
  "res-lakmud": ClipboardList, "support-folder": FolderOpen,
}

interface ThreeIsoViewportProps {
  model: IsoModelKind
  accentHex: string
  className: string
  ariaLabel: string
  interactiveDrag?: boolean
}

export function ThreeIsoViewport({
  model, accentHex, interactiveDrag, className, ariaLabel,
}: ThreeIsoViewportProps) {
  const Preview = model === "hero-hub" ? null : previews[model]
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      aria-keyshortcuts={interactiveDrag ? "ArrowLeft ArrowRight" : undefined}
      tabIndex={interactiveDrag ? 0 : undefined}
      data-iso-model={model}
      data-accent={accentHex}
      className={cn(
        "group/iso relative select-none",
        interactiveDrag && "cursor-grab touch-pan-y touch-pinch-zoom active:cursor-grabbing focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-emerald-700",
        className
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center group-data-[painted]/iso:hidden">
        {Preview ? (
          <Preview color={accentHex} className="size-1/2 max-h-14 max-w-14" strokeWidth={1.5} />
        ) : (
          <Image src="/images/logo-laci.webp" width={144} height={124} alt="" loading="eager" />
        )}
      </div>
    </div>
  )
}
