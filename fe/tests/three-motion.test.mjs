import assert from "node:assert/strict"
import { test } from "node:test"
import {
  advanceMotion, createMotion, frameRate, renderSize,
} from "../src/components/features/home/three-motion.ts"

test("hover tidak melompat meskipun halaman sudah lama dibuka", () => {
  const motion = createMotion()
  motion.elapsed = 3600
  for (const hovered of [true, false, true]) {
    motion.hovered = hovered
    for (let i = 0; i < 60; i++) {
      const previous = motion.hoverTime
      advanceMotion(motion, 1 / 60, false)
      assert.ok(motion.hoverTime >= previous)
      assert.ok(motion.hoverTime - previous <= 1 / 60 + 1e-9)
    }
  }
})

test("kecepatan animasi konsisten pada refresh rate yang berbeda", () => {
  const simulate = (fps) => {
    const motion = createMotion()
    motion.hovered = true
    for (let i = 0; i < fps; i++) advanceMotion(motion, 1 / fps, false)
    return motion
  }
  const slow = simulate(15)
  const fast = simulate(120)
  assert.ok(Math.abs(slow.elapsed - fast.elapsed) < 1e-9)
  assert.ok(Math.abs(slow.hoverTime - fast.hoverTime) < 0.005)
  assert.ok(Math.abs(slow.hover - fast.hover) < 1e-9)
})

test("mode jeda menghentikan waktu dan tetap mengizinkan rotasi manual", () => {
  const motion = createMotion()
  motion.dragging = true
  motion.targetYaw = 1.2
  motion.targetPitch = 0.4
  advanceMotion(motion, 10, true)
  assert.equal(motion.elapsed, 0)
  assert.equal(motion.dragYaw, 1.2)
  motion.dragging = false
  advanceMotion(motion, 10, false)
  assert.equal(motion.elapsed, 0.1)
  for (let i = 0; i < 120; i++) advanceMotion(motion, 1 / 60, false)
  assert.ok(Math.abs(motion.dragYaw) < 0.001 && Math.abs(motion.dragPitch) < 0.001)
})

test("saat scroll di HP beban turun dan drag tetap mendapat prioritas", () => {
  const m = createMotion()
  assert.equal(frameRate(m, true, true, false), 30)
  m.hovered = true
  assert.equal(frameRate(m, false, true, false), 60)
  assert.equal(frameRate(m, false, true, true), 15)
  m.dragging = true
  assert.equal(frameRate(m, true, true, true), 60)
})

test("ukuran render dibatasi tanpa meregangkan gambar 3D", () => {
  assert.deepEqual(renderSize(166, 138, 3, true), { width: 208, height: 173 })
  assert.deepEqual(renderSize(334, 300, 3, true), { width: 418, height: 375 })
  assert.deepEqual(renderSize(78, 78, 2, true), { width: 117, height: 117 })
  const desktop = renderSize(500, 390, 2, false)
  assert.ok(desktop.width <= 640 && desktop.height <= 540)
  assert.ok(Math.abs(desktop.width / desktop.height - 500 / 390) < 0.002)
})
