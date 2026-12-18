import * as THREE from "three"

export interface TactileMaterialSet {
  ceramic: THREE.MeshMatcapMaterial
  softGray: THREE.MeshMatcapMaterial
  softAccent: THREE.MeshMatcapMaterial
  accent: THREE.MeshMatcapMaterial
  accentDeep: THREE.MeshMatcapMaterial
  emerald: THREE.MeshMatcapMaterial
  gold: THREE.MeshMatcapMaterial
  blue: THREE.MeshMatcapMaterial
  amber: THREE.MeshMatcapMaterial
  dispose: () => void
}

type SurfaceTexture = THREE.CanvasTexture<HTMLCanvasElement | OffscreenCanvas>
const matcapCache = new Map<string, SurfaceTexture>()

function textureCanvas(size: number) {
  if (typeof document === "undefined") return new OffscreenCanvas(size, size)
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = size
  return canvas
}

function mixHex(hexA: number | string, hexB: number | string, t: number): string {
  const c = new THREE.Color(hexA).lerp(new THREE.Color(hexB), t)
  return `#${c.getHexString()}`
}

// Bake the highlights into one shared texture per finish. No scene lights are needed.
function getStudioMatcap(
  baseHex: string,
  options?: {
    metallic?: boolean
    specStrength?: number
    shadowMix?: number
    rimColor?: string
  }
): SurfaceTexture {
  const metallic = options?.metallic ?? false
  const specStrength = options?.specStrength ?? 0.62
  const shadowMix = options?.shadowMix ?? 0.34
  const rimColor = options?.rimColor ?? "#ecfdf5"

  const key = `${baseHex}|${metallic}|${specStrength}|${shadowMix}|${rimColor}`
  const cached = matcapCache.get(key)
  if (cached) return cached

  const size = 128
  const canvas = textureCanvas(size)
  const ctx = canvas.getContext("2d")

  if (ctx && "fillRect" in ctx) {
    const half = size / 2
    const deepShadow = mixHex(baseHex, metallic ? "#451a03" : "#0b2e23", shadowMix)
    const midTone = baseHex
    const brightLit = mixHex(baseHex, "#ffffff", metallic ? 0.42 : 0.34)
    const bounceTint = mixHex(baseHex, rimColor, 0.45)

    // Base deep fill
    ctx.fillStyle = deepShadow
    ctx.fillRect(0, 0, size, size)

    // Clip to sphere
    ctx.save()
    ctx.beginPath()
    ctx.arc(half, half, half, 0, Math.PI * 2)
    ctx.clip()

    // Main diffuse softbox key light (top-left)
    const keyGrad = ctx.createRadialGradient(
      size * 0.35,
      size * 0.3,
      size * 0.04,
      half,
      half,
      half * 1.05
    )
    keyGrad.addColorStop(0, brightLit)
    keyGrad.addColorStop(0.55, midTone)
    keyGrad.addColorStop(1, deepShadow)
    ctx.fillStyle = keyGrad
    ctx.fillRect(0, 0, size, size)

    // Subtle cool mint/studio lower-right rim bounce for 3D edge separation
    const rimGrad = ctx.createRadialGradient(
      size * 0.82,
      size * 0.78,
      size * 0.02,
      size * 0.72,
      size * 0.72,
      size * 0.56
    )
    rimGrad.addColorStop(0, bounceTint)
    rimGrad.addColorStop(0.5, "rgba(255,255,255,0)")
    rimGrad.addColorStop(1, "rgba(255,255,255,0)")
    ctx.globalAlpha = metallic ? 0.52 : 0.36
    ctx.fillStyle = rimGrad
    ctx.fillRect(0, 0, size, size)

    // Crisp glossy studio softbox specular highlight
    ctx.globalAlpha = specStrength
    const specGrad = ctx.createRadialGradient(
      size * 0.32,
      size * 0.27,
      0,
      size * 0.32,
      size * 0.27,
      size * (metallic ? 0.24 : 0.3)
    )
    specGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)")
    specGrad.addColorStop(0.45, "rgba(255, 255, 255, 0.32)")
    specGrad.addColorStop(1, "rgba(255, 255, 255, 0)")
    ctx.fillStyle = specGrad
    ctx.fillRect(0, 0, size, size)

    // Secondary crisp satin gleam for metallic gold
    if (metallic) {
      ctx.globalAlpha = 0.45
      const spec2 = ctx.createRadialGradient(
        size * 0.68,
        size * 0.24,
        0,
        size * 0.68,
        size * 0.24,
        size * 0.16
      )
      spec2.addColorStop(0, "rgba(255, 251, 235, 0.95)")
      spec2.addColorStop(1, "rgba(255, 251, 235, 0)")
      ctx.fillStyle = spec2
      ctx.fillRect(0, 0, size, size)
    }

    ctx.restore()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  matcapCache.set(key, tex)
  return tex
}

let cachedShadowTex: SurfaceTexture | null = null

function getContactShadowTexture(): SurfaceTexture {
  if (cachedShadowTex) return cachedShadowTex
  const size = 96
  const canvas = textureCanvas(size)
  const ctx = canvas.getContext("2d")
  if (ctx && "fillRect" in ctx) {
    const half = size / 2
    const grad = ctx.createRadialGradient(half, half, 4, half, half, half)
    grad.addColorStop(0, "rgba(6, 55, 34, 0.18)")
    grad.addColorStop(0.55, "rgba(6, 55, 34, 0.07)")
    grad.addColorStop(1, "rgba(6, 55, 34, 0)")
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  cachedShadowTex = tex
  return tex
}

export function disposeSharedTextures() {
  for (const texture of matcapCache.values()) texture.dispose()
  matcapCache.clear()
  cachedShadowTex?.dispose()
  cachedShadowTex = null
}

export function createTactileMaterials(accentHex: string): TactileMaterialSet {
  const softTintHex = mixHex("#ffffff", accentHex, 0.26)
  const deepTintHex = mixHex(accentHex, "#042016", 0.28)

  const ceramic = new THREE.MeshMatcapMaterial({
    matcap: getStudioMatcap("#f8fbfa", {
      specStrength: 0.72,
      shadowMix: 0.16,
      rimColor: "#d1fae5",
    }),
  })

  const softGray = new THREE.MeshMatcapMaterial({
    matcap: getStudioMatcap("#dce7e3", {
      specStrength: 0.45,
      shadowMix: 0.22,
      rimColor: "#ffffff",
    }),
  })

  const softAccent = new THREE.MeshMatcapMaterial({
    matcap: getStudioMatcap(softTintHex, {
      specStrength: 0.58,
      shadowMix: 0.22,
      rimColor: "#ffffff",
    }),
  })

  const accent = new THREE.MeshMatcapMaterial({
    matcap: getStudioMatcap(accentHex, {
      specStrength: 0.78,
      shadowMix: 0.34,
      rimColor: "#ffffff",
    }),
  })

  const accentDeep = new THREE.MeshMatcapMaterial({
    matcap: getStudioMatcap(deepTintHex, {
      specStrength: 0.65,
      shadowMix: 0.38,
      rimColor: "#a7f3d0",
    }),
  })

  const emerald = new THREE.MeshMatcapMaterial({
    matcap: getStudioMatcap("#0a8744", {
      specStrength: 0.8,
      shadowMix: 0.36,
      rimColor: "#bbf7d0",
    }),
  })

  const gold = new THREE.MeshMatcapMaterial({
    matcap: getStudioMatcap("#f4b63f", {
      metallic: true,
      specStrength: 0.88,
      shadowMix: 0.42,
      rimColor: "#fef3c7",
    }),
  })

  const blue = new THREE.MeshMatcapMaterial({
    matcap: getStudioMatcap("#2563eb", {
      specStrength: 0.76,
      shadowMix: 0.34,
      rimColor: "#dbeafe",
    }),
  })

  const amber = new THREE.MeshMatcapMaterial({
    matcap: getStudioMatcap("#f97316", {
      specStrength: 0.76,
      shadowMix: 0.34,
      rimColor: "#ffedd5",
    }),
  })

  return {
    ceramic,
    softGray,
    softAccent,
    accent,
    accentDeep,
    emerald,
    gold,
    blue,
    amber,
    dispose: () => {
      ceramic.dispose()
      softGray.dispose()
      softAccent.dispose()
      accent.dispose()
      accentDeep.dispose()
      emerald.dispose()
      gold.dispose()
      blue.dispose()
      amber.dispose()
    },
  }
}

export function createRoundedRectShape(
  width: number,
  height: number,
  radius: number
): THREE.Shape {
  const x = -width / 2
  const y = -height / 2
  const r = Math.min(radius, width / 2, height / 2)
  const shape = new THREE.Shape()

  shape.moveTo(x + r, y)
  shape.lineTo(x + width - r, y)
  shape.quadraticCurveTo(x + width, y, x + width, y + r)
  shape.lineTo(x + width, y + height - r)
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height)
  shape.lineTo(x + r, y + height)
  shape.quadraticCurveTo(x, y + height, x, y + height - r)
  shape.lineTo(x, y + r)
  shape.quadraticCurveTo(x, y, x + r, y)

  return shape
}

/**
 * Lean rounded horizontal 3D tile (low triangle count, smooth bevels).
 */
export function createRoundedTileGeometry(
  width: number,
  depth: number,
  thickness: number,
  radius = 0.16,
  bevel = 0.036
): THREE.BufferGeometry {
  const shape = createRoundedRectShape(width, depth, radius)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.02, thickness - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 5,
  })
  geo.rotateX(-Math.PI / 2)
  geo.center()
  return geo
}

/**
 * Lean upright rounded 3D slab (low triangle count, smooth bevels).
 */
export function createRoundedSlabGeometry(
  width: number,
  height: number,
  depth: number,
  radius = 0.14,
  bevel = 0.034
): THREE.BufferGeometry {
  const shape = createRoundedRectShape(width, height, radius)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.02, depth - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 5,
  })
  geo.center()
  return geo
}

export function addSculptedMesh(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  trackGeo: (g: THREE.BufferGeometry) => void
): THREE.Mesh {
  trackGeo(geometry)
  const mesh = new THREE.Mesh(geometry, material)
  parent.add(mesh)
  return mesh
}

export function addContactShadow(
  parent: THREE.Object3D,
  radius: number,
  y: number,
  trackGeo: (g: THREE.BufferGeometry) => void,
  trackMat: <T extends THREE.Material>(m: T) => T
): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(radius * 2, radius * 2)
  trackGeo(geo)
  const mat = trackMat(
    new THREE.MeshBasicMaterial({
      map: getContactShadowTexture(),
      transparent: true,
      depthWrite: false,
    })
  )
  const mesh = new THREE.Mesh(geo, mat)
  mesh.rotation.x = -Math.PI / 2
  mesh.position.y = y
  parent.add(mesh)
  return mesh
}
