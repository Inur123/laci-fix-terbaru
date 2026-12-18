import { createStage, type StageMessage, type StageResult } from "./three-renderer"

function report(event: StageResult) {
  self.postMessage(event)
}

try {
  if (typeof requestAnimationFrame !== "function" || typeof createImageBitmap !== "function") {
    throw new Error("Worker rendering unavailable")
  }
  const stage = createStage(new OffscreenCanvas(1, 1), report)
  self.onmessage = (event: MessageEvent<StageMessage>) => stage.send(event.data)
  report({ type: "ready" })
} catch {
  report({ type: "unavailable" })
}
