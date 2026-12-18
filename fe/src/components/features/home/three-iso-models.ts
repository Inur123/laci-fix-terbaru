import * as THREE from "three"
import {
  addContactShadow,
  addSculptedMesh,
  createRoundedSlabGeometry,
  createRoundedTileGeometry,
  createTactileMaterials,
} from "./three-iso-primitives"
import type { Motion } from "./three-motion"

export type IsoModelKind =
  | "hero-hub"
  | "calendar-flip"
  | "member-cards"
  | "vault-lockers"
  | "mail-envelope"
  | "paper-plane"
  | "pac-nodes"
  | "agenda-blocks"
  | "chart-bars"
  | "padlock"
  | "qr-scanner"
  | "res-surat"
  | "res-makesta"
  | "res-logo"
  | "res-peraturan"
  | "res-sp"
  | "res-lakmud"
  | "support-folder"

export interface IsoModelInstance {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  root: THREE.Group
  update: (motion: Motion) => void
  dispose: () => void
}

function createBaseScene(
  camPos: [number, number, number],
  fov = 28
): { scene: THREE.Scene; camera: THREE.PerspectiveCamera; root: THREE.Group } {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100)
  camera.position.set(...camPos)
  camera.lookAt(0, 0, 0)

  const root = new THREE.Group()
  scene.add(root)
  return { scene, camera, root }
}

export function buildIsoModel(
  kind: IsoModelKind,
  accentHex: string,
  invalidate: () => void
): IsoModelInstance {
  const geometries: THREE.BufferGeometry[] = []
  const extraMaterials: THREE.Material[] = []
  let disposed = false
  let logoTexture: THREE.Texture | undefined

  const trackGeo = (g: THREE.BufferGeometry) => {
    geometries.push(g)
  }
  const trackMat = <T extends THREE.Material>(m: T): T => {
    extraMaterials.push(m)
    return m
  }

  const mats = createTactileMaterials(accentHex)

  const cleanup = () => {
    disposed = true
    mats.dispose()
    for (const g of geometries) g.dispose()
    for (const m of extraMaterials) m.dispose()
    logoTexture?.dispose()
  }

  if (kind === "hero-hub") {
    const { scene, camera, root } = createBaseScene([6.1, 3.8, 6.4], 28)
    root.position.y = -0.15

    addContactShadow(root, 2.35, -1.48, trackGeo, trackMat)

    const platform = addSculptedMesh(
      root,
      new THREE.CylinderGeometry(1.75, 1.88, 0.14, 32),
      mats.ceramic,
      trackGeo
    )
    platform.position.y = -1.36

    const platformTrim = addSculptedMesh(
      root,
      new THREE.TorusGeometry(1.82, 0.032, 10, 40),
      mats.emerald,
      trackGeo
    )
    platformTrim.rotation.x = Math.PI / 2
    platformTrim.position.y = -1.3

    // Main 3-Tier "Laci Digital" Smart Archive Cabinet
    const cabinetGroup = new THREE.Group()
    cabinetGroup.position.set(0, -0.16, 0)
    root.add(cabinetGroup)

    const topPlate = addSculptedMesh(
      cabinetGroup,
      createRoundedTileGeometry(2.04, 1.54, 0.18, 0.2, 0.036),
      mats.emerald,
      trackGeo
    )
    topPlate.position.y = 1.02

    const bottomPlate = addSculptedMesh(
      cabinetGroup,
      createRoundedTileGeometry(2.04, 1.54, 0.18, 0.2, 0.036),
      mats.emerald,
      trackGeo
    )
    bottomPlate.position.y = -1.02

    const backPanel = addSculptedMesh(
      cabinetGroup,
      createRoundedSlabGeometry(1.98, 2.1, 0.16, 0.18, 0.03),
      mats.emerald,
      trackGeo
    )
    backPanel.position.set(0, 0, -0.68)

    const sideGeo = createRoundedSlabGeometry(0.16, 2.1, 1.48, 0.12, 0.028)
    const leftSide = addSculptedMesh(
      cabinetGroup,
      sideGeo.clone(),
      mats.emerald,
      trackGeo
    )
    leftSide.position.set(-0.94, 0, 0)

    const rightSide = addSculptedMesh(
      cabinetGroup,
      sideGeo,
      mats.emerald,
      trackGeo
    )
    rightSide.position.set(0.94, 0, 0)

    const footGeo = new THREE.CylinderGeometry(0.08, 0.06, 0.14, 12)
    ;[
      [-0.74, 0.52],
      [0.74, 0.52],
      [-0.74, -0.52],
      [0.74, -0.52],
    ].forEach(([fx, fz]) => {
      const foot = addSculptedMesh(
        cabinetGroup,
        footGeo.clone(),
        mats.gold,
        trackGeo
      )
      foot.position.set(fx, -1.14, fz)
    })
    footGeo.dispose()

    const drawers: THREE.Group[] = []
    const drawerYs = [-0.62, 0, 0.62]
    const handleGeo = new THREE.CapsuleGeometry(0.04, 0.44, 6, 12)
    handleGeo.rotateZ(Math.PI / 2)
    const drawerFolders: THREE.Mesh[] = []

    drawerYs.forEach((dy, idx) => {
      const dGroup = new THREE.Group()
      dGroup.position.set(0, dy, 0.04)
      cabinetGroup.add(dGroup)

      const tray = addSculptedMesh(
        dGroup,
        new THREE.BoxGeometry(1.68, 0.42, 1.18),
        mats.softGray,
        trackGeo
      )
      tray.position.set(0, -0.04, -0.02)

      const front = addSculptedMesh(
        dGroup,
        createRoundedSlabGeometry(1.78, 0.52, 0.14, 0.1, 0.028),
        mats.ceramic,
        trackGeo
      )
      front.position.set(0, 0, 0.62)

      const handle = addSculptedMesh(
        dGroup,
        handleGeo.clone(),
        idx === 1 ? mats.gold : mats.emerald,
        trackGeo
      )
      handle.position.set(0, 0.04, 0.73)

      const pill = addSculptedMesh(
        dGroup,
        createRoundedSlabGeometry(0.42, 0.06, 0.04, 0.03, 0.008),
        idx === 2 ? mats.emerald : idx === 1 ? mats.blue : mats.amber,
        trackGeo
      )
      pill.position.set(0, -0.13, 0.7)

      if (idx >= 1) {
        const folderMats = [mats.blue, mats.emerald, mats.amber]
        folderMats.forEach((fMat, fi) => {
          const folder = addSculptedMesh(
            dGroup,
            createRoundedSlabGeometry(1.36, 0.36, 0.06, 0.05, 0.012),
            fMat,
            trackGeo
          )
          folder.position.set(0, 0.16, 0.25 - fi * 0.22)
          drawerFolders.push(folder)
        })
      }

      drawers.push(dGroup)
    })
    handleGeo.dispose()

    // Floating 3D Laci Digital Medallion Above the Cabinet
    const medallionGroup = new THREE.Group()
    medallionGroup.position.set(0, 1.56, 0.06)
    root.add(medallionGroup)

    const medRim = addSculptedMesh(
      medallionGroup,
      new THREE.TorusGeometry(0.54, 0.065, 12, 32),
      mats.gold,
      trackGeo
    )
    medRim.rotation.y = Math.PI / 4

    const medDiscGeo = new THREE.CylinderGeometry(0.51, 0.51, 0.1, 32)
    medDiscGeo.rotateX(Math.PI / 2)
    const medDisc = addSculptedMesh(
      medallionGroup,
      medDiscGeo,
      mats.ceramic,
      trackGeo
    )
    medDisc.rotation.y = Math.PI / 4

    const logoMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        alphaTest: 0.05,
      })
    )
    logoMat.visible = false
    const applyLogo = (tex: THREE.Texture) => {
      if (disposed) {
        tex.dispose()
        return
      }
      tex.colorSpace = THREE.SRGBColorSpace
      logoTexture = tex
      logoMat.map = tex
      logoMat.visible = true
      logoMat.needsUpdate = true
      invalidate()
    }
    const logoUrl = new URL("/images/logo-laci.webp", location.origin).href
    if (typeof document === "undefined") {
      // ImageBitmap must be flipped at decode time in a worker.
      new THREE.ImageBitmapLoader()
        .setOptions({ imageOrientation: "flipY", resizeWidth: 192 })
        .load(logoUrl, (bitmap) => {
          const texture = new THREE.Texture(bitmap)
          texture.addEventListener("dispose", () => bitmap.close())
          texture.needsUpdate = true
          applyLogo(texture)
        })
    } else {
      new THREE.TextureLoader().load(logoUrl, applyLogo)
    }
    const logoPlaneGeo = new THREE.PlaneGeometry(0.84, 0.74)
    trackGeo(logoPlaneGeo)
    const logoFront = new THREE.Mesh(logoPlaneGeo, logoMat)
    logoFront.position.z = 0.058
    medDisc.add(logoFront)

    const logoBack = new THREE.Mesh(logoPlaneGeo, logoMat)
    logoBack.position.z = -0.058
    logoBack.rotation.y = Math.PI
    medDisc.add(logoBack)

    // Floating Satellite 1: 3D Mini Analytics Plaque (Left-Front)
    const chartPlaque = new THREE.Group()
    chartPlaque.position.set(-1.95, 0.35, 0.55)
    chartPlaque.rotation.y = 0.45
    root.add(chartPlaque)

    addSculptedMesh(
      chartPlaque,
      createRoundedSlabGeometry(1.06, 0.84, 0.12, 0.14, 0.022),
      mats.ceramic,
      trackGeo
    )
    const miniBars: Array<{ mesh: THREE.Mesh; baseH: number; phase: number }> = []
    ;[
      { x: -0.26, h: 0.28, m: mats.blue },
      { x: 0, h: 0.44, m: mats.emerald },
      { x: 0.26, h: 0.36, m: mats.amber },
    ].forEach((b, i) => {
      const bar = addSculptedMesh(
        chartPlaque,
        createRoundedSlabGeometry(0.16, b.h, 0.1, 0.04, 0.01),
        b.m,
        trackGeo
      )
      bar.position.set(b.x, -0.22 + b.h / 2, 0.09)
      miniBars.push({ mesh: bar, baseH: b.h, phase: i * 1.1 })
    })

    // Floating Satellite 2: 3D Stamped Letter / Surat Card (Right-Front)
    const letterPlaque = new THREE.Group()
    letterPlaque.position.set(1.92, 0.48, 0.42)
    letterPlaque.rotation.y = -0.35
    root.add(letterPlaque)

    addSculptedMesh(
      letterPlaque,
      createRoundedSlabGeometry(0.96, 1.12, 0.1, 0.14, 0.022),
      mats.ceramic,
      trackGeo
    )
    const letterHeader = addSculptedMesh(
      letterPlaque,
      createRoundedSlabGeometry(0.68, 0.16, 0.05, 0.05, 0.01),
      mats.emerald,
      trackGeo
    )
    letterHeader.position.set(0, 0.3, 0.07)

    ;[0.06, -0.12, -0.3].forEach((ly, i) => {
      const line = addSculptedMesh(
        letterPlaque,
        createRoundedSlabGeometry(i === 2 ? 0.46 : 0.64, 0.08, 0.04, 0.03, 0.008),
        mats.softGray,
        trackGeo
      )
      line.position.set(i === 2 ? -0.09 : 0, ly, 0.068)
    })

    const sealBadge = addSculptedMesh(
      letterPlaque,
      new THREE.CylinderGeometry(0.18, 0.18, 0.08, 18),
      mats.gold,
      trackGeo
    )
    sealBadge.rotation.x = Math.PI / 2
    sealBadge.position.set(0.36, -0.36, 0.1)

    // Floating Ambient 3D Mint & Gold Spheres
    const orbCoords: [number, number, number, number, boolean][] = [
      [-1.7, 1.38, -0.4, 0.14, false],
      [1.75, 1.42, -0.5, 0.11, true],
      [-1.55, -0.82, 1.05, 0.1, true],
      [1.68, -0.76, 1.0, 0.13, false],
      [0.95, 1.65, -0.9, 0.09, false],
    ]
    const orbs: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }> = []
    orbCoords.forEach(([ox, oy, oz, r, isGold], i) => {
      const orb = addSculptedMesh(
        root,
        new THREE.SphereGeometry(r, 14, 14),
        isGold ? mats.gold : mats.softAccent,
        trackGeo
      )
      orb.position.set(ox, oy, oz)
      orbs.push({ mesh: orb, baseY: oy, phase: i * 1.25 })
    })

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover, dragYaw, dragPitch }) => {
        root.rotation.y = Math.sin(elapsed * 0.42) * 0.16 + dragYaw
        root.rotation.x = dragPitch * 0.5

        cabinetGroup.position.y = -0.16 + Math.sin(elapsed * 1.2) * 0.05

        const waveMid = Math.sin(elapsed * 1.45) * 0.5 + 0.5
        const waveTop = Math.sin(elapsed * 1.45 + 2.1) * 0.5 + 0.5
        drawers[0].position.z = 0.04 + hover * 0.14
        drawers[1].position.z = 0.08 + waveMid * 0.48 + hover * 0.18
        drawers[2].position.z = 0.06 + waveTop * 0.34 + hover * 0.22

        drawerFolders.forEach((f, idx) => {
          f.position.y =
            0.15 +
            Math.max(0, Math.sin(elapsed * 1.6 + idx * 0.8)) *
              (0.09 + hover * 0.07)
        })

        medallionGroup.position.y =
          1.56 + Math.sin(elapsed * 1.65) * 0.09 + hover * 0.08
        medallionGroup.rotation.y = Math.sin(elapsed * 0.85) * 0.28

        chartPlaque.position.y = 0.35 + Math.sin(elapsed * 1.5 + 0.8) * 0.12
        miniBars.forEach((b) => {
          const factor =
            0.78 +
            (Math.sin(elapsed * 2.2 + b.phase) * 0.5 + 0.5) *
              (0.34 + hover * 0.2)
          b.mesh.scale.y = factor
          b.mesh.position.y = -0.22 + (b.baseH * factor) / 2
        })

        letterPlaque.position.y = 0.48 + Math.cos(elapsed * 1.4) * 0.12
        sealBadge.rotation.z = elapsed * 0.9

        orbs.forEach((o) => {
          o.mesh.position.y = o.baseY + Math.sin(elapsed * 1.8 + o.phase) * 0.12
        })
      },
      dispose: cleanup,
    }
  }

  if (kind === "calendar-flip") {
    const { scene, camera, root } = createBaseScene([4.3, 3.3, 4.5], 26)
    addContactShadow(root, 1.15, -0.82, trackGeo, trackMat)

    const body = addSculptedMesh(
      root,
      createRoundedSlabGeometry(1.52, 1.38, 0.3, 0.2, 0.04),
      mats.ceramic,
      trackGeo
    )
    body.rotation.x = -0.18

    const header = addSculptedMesh(
      body,
      createRoundedSlabGeometry(1.36, 0.36, 0.12, 0.1, 0.02),
      mats.accent,
      trackGeo
    )
    header.position.set(0, 0.42, 0.14)

    const ringGeo = new THREE.TorusGeometry(0.11, 0.036, 8, 16)
    ;[-0.44, 0, 0.44].forEach((rx) => {
      const ring = addSculptedMesh(body, ringGeo.clone(), mats.gold, trackGeo)
      ring.position.set(rx, 0.72, 0.04)
      ring.rotation.y = Math.PI / 2
    })
    ringGeo.dispose()

    const pagePivot = new THREE.Group()
    pagePivot.position.set(0, 0.22, 0.16)
    body.add(pagePivot)

    const page = addSculptedMesh(
      pagePivot,
      createRoundedSlabGeometry(1.24, 0.76, 0.08, 0.1, 0.018),
      mats.softAccent,
      trackGeo
    )
    page.position.set(0, -0.4, 0.02)

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const isToday = r === 0 && c === 1
        const cell = addSculptedMesh(
          page,
          new THREE.BoxGeometry(0.24, 0.18, 0.06),
          isToday ? mats.accent : mats.ceramic,
          trackGeo
        )
        cell.position.set(-0.34 + c * 0.34, 0.14 - r * 0.27, 0.04)
      }
    }

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.position.y = Math.sin(elapsed * 1.55) * 0.06 + hover * 0.08
        root.rotation.y = Math.sin(elapsed * 0.7) * 0.22 + hover * 0.28
        const flip = Math.max(0, Math.sin(elapsed * 1.75))
        pagePivot.rotation.x = -(flip * 0.5 + hover * 0.45)
      },
      dispose: cleanup,
    }
  }

  if (kind === "member-cards") {
    const { scene, camera, root } = createBaseScene([4.4, 3.6, 4.6], 26)
    addContactShadow(root, 1.25, -0.82, trackGeo, trackMat)

    const cardMats = [mats.softGray, mats.softAccent, mats.ceramic]
    const cards: THREE.Mesh[] = []
    cardMats.forEach((m, i) => {
      const card = addSculptedMesh(
        root,
        createRoundedTileGeometry(1.58, 1.06, 0.14, 0.18, 0.028),
        m,
        trackGeo
      )
      if (i === 2) {
        const avatar = addSculptedMesh(
          card,
          new THREE.CylinderGeometry(0.22, 0.22, 0.08, 18),
          mats.accent,
          trackGeo
        )
        avatar.position.set(-0.42, 0.08, 0)

        ;[0.18, 0, -0.18].forEach((lz, li) => {
          const ln = addSculptedMesh(
            card,
            new THREE.BoxGeometry(li === 0 ? 0.64 : 0.48, 0.05, 0.1),
            li === 0 ? mats.accent : mats.softAccent,
            trackGeo
          )
          ln.position.set(0.24, 0.08, lz)
        })
      }
      cards.push(card)
    })

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y = Math.sin(elapsed * 0.65) * 0.26 + hover * 0.34
        cards.forEach((card, i) => {
          const spread =
            0.32 + hover * 0.18 + Math.sin(elapsed * 1.5 + i) * 0.04
          card.position.y = (i - 1) * spread
          card.position.x = (i - 1) * (0.12 + hover * 0.1)
        })
      },
      dispose: cleanup,
    }
  }

  if (kind === "vault-lockers") {
    const { scene, camera, root } = createBaseScene([4.5, 3.4, 4.6], 26)
    addContactShadow(root, 1.25, -0.84, trackGeo, trackMat)

    addSculptedMesh(
      root,
      createRoundedSlabGeometry(1.68, 1.38, 0.96, 0.2, 0.04),
      mats.accent,
      trackGeo
    )

    const drawers: THREE.Group[] = []
    ;[0.32, -0.32].forEach((dy, idx) => {
      const dg = new THREE.Group()
      dg.position.set(0, dy, 0.44)
      root.add(dg)

      addSculptedMesh(
        dg,
        createRoundedSlabGeometry(1.38, 0.48, 0.16, 0.1, 0.026),
        mats.ceramic,
        trackGeo
      )

      const handle = addSculptedMesh(
        dg,
        new THREE.CapsuleGeometry(0.038, 0.36, 6, 12),
        idx === 0 ? mats.gold : mats.accent,
        trackGeo
      )
      handle.rotation.z = Math.PI / 2
      handle.position.set(0, 0, 0.11)

      if (idx === 0) {
        const doc = addSculptedMesh(
          dg,
          new THREE.BoxGeometry(1.06, 0.32, 0.06),
          mats.softAccent,
          trackGeo
        )
        doc.position.set(0, 0.22, -0.18)
      }
      drawers.push(dg)
    })

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y =
          -0.22 + Math.sin(elapsed * 0.6) * 0.18 + hover * 0.25
        root.position.y = Math.sin(elapsed * 1.4) * 0.05
        const slide =
          (Math.sin(elapsed * 1.7) * 0.5 + 0.5) * 0.28 + hover * 0.24
        drawers[0].position.z = 0.44 + slide
      },
      dispose: cleanup,
    }
  }

  if (kind === "mail-envelope") {
    const { scene, camera, root } = createBaseScene([4.4, 3.3, 4.6], 26)
    addContactShadow(root, 1.2, -0.78, trackGeo, trackMat)

    addSculptedMesh(
      root,
      createRoundedSlabGeometry(1.64, 1.06, 0.3, 0.16, 0.036),
      mats.accent,
      trackGeo
    )

    const letter = addSculptedMesh(
      root,
      createRoundedSlabGeometry(1.28, 0.96, 0.09, 0.1, 0.018),
      mats.ceramic,
      trackGeo
    )
    letter.position.set(0, 0.26, 0.04)

    ;[0.18, 0, -0.18].forEach((ly, i) => {
      const ln = addSculptedMesh(
        letter,
        new THREE.BoxGeometry(i === 0 ? 0.72 : 0.88, 0.08, 0.04),
        i === 0 ? mats.accent : mats.softAccent,
        trackGeo
      )
      ln.position.set(0, ly, 0.06)
    })

    const flapPivot = new THREE.Group()
    flapPivot.position.set(0, 0.5, 0.13)
    root.add(flapPivot)

    const flapShape = new THREE.Shape()
    flapShape.moveTo(-0.74, 0)
    flapShape.lineTo(0.74, 0)
    flapShape.lineTo(0, -0.5)
    flapShape.closePath()
    const flapGeo = new THREE.ExtrudeGeometry(flapShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelSize: 0.016,
      bevelThickness: 0.016,
      bevelSegments: 1,
    })
    const flap = addSculptedMesh(flapPivot, flapGeo, mats.softAccent, trackGeo)
    flap.position.z = -0.03

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y = Math.sin(elapsed * 0.7) * 0.22 + hover * 0.26
        const openWave =
          (Math.sin(elapsed * 1.6) * 0.5 + 0.5) * 0.65 + hover * 0.5
        flapPivot.rotation.x = -0.5 - Math.min(1.7, openWave * 1.35)
        letter.position.y = 0.14 + Math.min(0.55, openWave * 0.48)
      },
      dispose: cleanup,
    }
  }

  if (kind === "paper-plane") {
    const { scene, camera, root } = createBaseScene([4.5, 3.6, 4.6], 26)
    addContactShadow(root, 1.2, -0.78, trackGeo, trackMat)

    const tray = addSculptedMesh(
      root,
      createRoundedTileGeometry(1.48, 1.48, 0.2, 0.24, 0.036),
      mats.ceramic,
      trackGeo
    )
    tray.position.y = -0.44

    const ring = addSculptedMesh(
      root,
      new THREE.TorusGeometry(0.84, 0.026, 8, 32),
      mats.softAccent,
      trackGeo
    )
    ring.rotation.x = Math.PI / 2
    ring.position.y = 0.24

    const planeGroup = new THREE.Group()
    root.add(planeGroup)

    const wingShape = new THREE.Shape()
    wingShape.moveTo(0, 0.52)
    wingShape.lineTo(0.4, -0.32)
    wingShape.lineTo(0, -0.16)
    wingShape.lineTo(-0.4, -0.32)
    wingShape.closePath()
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSize: 0.02,
      bevelThickness: 0.02,
      bevelSegments: 2,
    })
    wingGeo.rotateX(Math.PI / 2)
    wingGeo.center()
    addSculptedMesh(planeGroup, wingGeo, mats.accent, trackGeo)

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover, hoverTime }) => {
        const angle = elapsed * 1.2 + hoverTime * 0.85
        planeGroup.position.set(
          Math.cos(angle) * 0.84,
          0.3 + Math.sin(angle * 2) * 0.12 + hover * 0.1,
          Math.sin(angle) * 0.84
        )
        planeGroup.rotation.y = -angle
        planeGroup.rotation.z = -0.26
        tray.position.y = -0.44 + Math.sin(elapsed * 1.4) * 0.04
      },
      dispose: cleanup,
    }
  }

  if (kind === "pac-nodes") {
    const { scene, camera, root } = createBaseScene([4.6, 3.8, 4.6], 26)
    addContactShadow(root, 1.3, -0.72, trackGeo, trackMat)

    const core = addSculptedMesh(
      root,
      new THREE.SphereGeometry(0.42, 18, 18),
      mats.accent,
      trackGeo
    )
    const halo = addSculptedMesh(
      root,
      new THREE.TorusGeometry(0.95, 0.032, 10, 32),
      mats.softAccent,
      trackGeo
    )
    halo.rotation.x = Math.PI / 2

    const satNodes: THREE.Group[] = []
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2
      const g = new THREE.Group()
      g.position.set(Math.cos(a) * 0.96, 0, Math.sin(a) * 0.96)
      addSculptedMesh(
        g,
        new THREE.SphereGeometry(0.22, 14, 14),
        i % 2 === 0 ? mats.ceramic : mats.gold,
        trackGeo
      )
      root.add(g)
      satNodes.push(g)
    }

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover, hoverTime }) => {
        root.rotation.y = elapsed * 0.45 + hoverTime * 0.55
        core.scale.setScalar(
          1 + Math.sin(elapsed * 2.2) * 0.06 + hover * 0.08
        )
        satNodes.forEach((n, i) => {
          n.position.y = Math.sin(elapsed * 2 + i * 1.5) * 0.14
        })
      },
      dispose: cleanup,
    }
  }

  if (kind === "agenda-blocks") {
    const { scene, camera, root } = createBaseScene([4.5, 3.7, 4.6], 26)
    addContactShadow(root, 1.25, -0.7, trackGeo, trackMat)

    addSculptedMesh(
      root,
      createRoundedTileGeometry(1.76, 1.44, 0.2, 0.22, 0.036),
      mats.ceramic,
      trackGeo
    )

    const blocks: Array<{ mesh: THREE.Mesh; phase: number }> = []
    const coords: [number, number, number, THREE.Material][] = [
      [-0.48, -0.34, 0.4, mats.softAccent],
      [0.04, -0.34, 0.4, mats.accent],
      [0.54, -0.34, 0.4, mats.gold],
      [-0.48, 0.24, 0.4, mats.emerald],
      [0.2, 0.24, 0.76, mats.accent],
    ]
    coords.forEach(([bx, bz, w, m], i) => {
      const b = addSculptedMesh(
        root,
        createRoundedTileGeometry(w, 0.36, 0.2, 0.1, 0.026),
        m,
        trackGeo
      )
      b.position.set(bx, 0.24, bz)
      blocks.push({ mesh: b, phase: i * 0.85 })
    })

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y = Math.sin(elapsed * 0.65) * 0.22 + hover * 0.26
        blocks.forEach((b) => {
          b.mesh.position.y =
            0.24 +
            (Math.sin(elapsed * 2 + b.phase) * 0.5 + 0.5) *
              (0.18 + hover * 0.18)
        })
      },
      dispose: cleanup,
    }
  }

  if (kind === "chart-bars") {
    const { scene, camera, root } = createBaseScene([4.5, 3.5, 4.6], 26)
    addContactShadow(root, 1.25, -0.78, trackGeo, trackMat)

    const base = addSculptedMesh(
      root,
      createRoundedTileGeometry(1.82, 1.26, 0.18, 0.2, 0.036),
      mats.ceramic,
      trackGeo
    )
    base.position.y = -0.46

    const specs = [
      { h: 0.48, m: mats.softAccent },
      { h: 0.82, m: mats.blue },
      { h: 0.64, m: mats.amber },
      { h: 1.12, m: mats.accent },
    ]
    const bars: Array<{ mesh: THREE.Mesh; h: number; phase: number }> = []
    specs.forEach((s, i) => {
      const bar = addSculptedMesh(
        root,
        createRoundedSlabGeometry(0.28, s.h, 0.28, 0.08, 0.022),
        s.m,
        trackGeo
      )
      bar.position.set(-0.56 + i * 0.38, -0.37 + s.h / 2, 0)
      bars.push({ mesh: bar, h: s.h, phase: i * 0.85 })
    })

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y = Math.sin(elapsed * 0.65) * 0.22 + hover * 0.28
        bars.forEach((b) => {
          const factor =
            0.8 +
            (Math.sin(elapsed * 2.1 + b.phase) * 0.5 + 0.5) *
              (0.28 + hover * 0.2)
          b.mesh.scale.y = factor
          b.mesh.position.y = -0.37 + (b.h * factor) / 2
        })
      },
      dispose: cleanup,
    }
  }

  if (kind === "padlock") {
    const { scene, camera, root } = createBaseScene([4.4, 3.3, 4.6], 26)
    addContactShadow(root, 1.1, -0.92, trackGeo, trackMat)

    const body = addSculptedMesh(
      root,
      createRoundedSlabGeometry(1.38, 1.12, 0.52, 0.26, 0.048),
      mats.accent,
      trackGeo
    )
    body.position.y = -0.24

    const keyCircle = addSculptedMesh(
      body,
      new THREE.CylinderGeometry(0.16, 0.16, 0.1, 18),
      mats.ceramic,
      trackGeo
    )
    keyCircle.rotation.x = Math.PI / 2
    keyCircle.position.set(0, 0.06, 0.26)

    const keySlot = addSculptedMesh(
      body,
      new THREE.BoxGeometry(0.11, 0.26, 0.1),
      mats.ceramic,
      trackGeo
    )
    keySlot.position.set(0, -0.1, 0.26)

    const shackleGroup = new THREE.Group()
    shackleGroup.position.set(0, 0.34, 0)
    root.add(shackleGroup)

    addSculptedMesh(
      shackleGroup,
      new THREE.TorusGeometry(0.4, 0.11, 12, 24, Math.PI),
      mats.gold,
      trackGeo
    )
    const legGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.34, 12)
    ;[-0.4, 0.4].forEach((lx) => {
      const leg = addSculptedMesh(
        shackleGroup,
        legGeo.clone(),
        mats.gold,
        trackGeo
      )
      leg.position.set(lx, -0.17, 0)
    })
    legGeo.dispose()

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y = Math.sin(elapsed * 0.65) * 0.24 + hover * 0.34
        root.position.y = Math.sin(elapsed * 1.45) * 0.05
        const lift =
          (Math.sin(elapsed * 1.9) * 0.5 + 0.5) * 0.12 + hover * 0.14
        shackleGroup.position.y = 0.34 + lift
      },
      dispose: cleanup,
    }
  }

  if (kind === "qr-scanner") {
    const { scene, camera, root } = createBaseScene([4.5, 3.8, 4.6], 26)
    addContactShadow(root, 1.25, -0.7, trackGeo, trackMat)

    addSculptedMesh(
      root,
      createRoundedTileGeometry(1.62, 1.62, 0.22, 0.24, 0.036),
      mats.ceramic,
      trackGeo
    )

    const finders: [number, number][] = [
      [-0.44, -0.44],
      [0.44, -0.44],
      [-0.44, 0.44],
    ]
    finders.forEach(([fx, fz]) => {
      const b = addSculptedMesh(
        root,
        new THREE.BoxGeometry(0.44, 0.12, 0.44),
        mats.accent,
        trackGeo
      )
      b.position.set(fx, 0.15, fz)

      const c = addSculptedMesh(
        b,
        new THREE.BoxGeometry(0.18, 0.08, 0.18),
        mats.ceramic,
        trackGeo
      )
      c.position.y = 0.05
    })

    ;[
      [0.24, 0.2],
      [0.52, 0.2],
      [0.24, 0.48],
      [0.52, 0.48],
      [0.02, 0],
    ].forEach(([mx, mz]) => {
      const m = addSculptedMesh(
        root,
        new THREE.BoxGeometry(0.17, 0.1, 0.17),
        mats.softAccent,
        trackGeo
      )
      m.position.set(mx, 0.14, mz)
    })

    const scanBar = addSculptedMesh(
      root,
      new THREE.CapsuleGeometry(0.042, 1.56, 6, 12),
      mats.gold,
      trackGeo
    )
    scanBar.rotation.z = Math.PI / 2
    scanBar.position.y = 0.3

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover, hoverTime }) => {
        root.rotation.y = Math.sin(elapsed * 0.6) * 0.22 + hover * 0.28
        scanBar.position.z = Math.sin(elapsed * 2.2 + hoverTime * 1.4) * 0.65
      },
      dispose: cleanup,
    }
  }

  if (kind === "res-surat") {
    const { scene, camera, root } = createBaseScene([3.9, 3.1, 4.0], 25)
    const back = addSculptedMesh(
      root,
      createRoundedSlabGeometry(1.16, 1.44, 0.1, 0.14, 0.02),
      mats.softAccent,
      trackGeo
    )
    back.position.set(-0.14, -0.06, -0.14)

    const front = addSculptedMesh(
      root,
      createRoundedSlabGeometry(1.16, 1.44, 0.12, 0.14, 0.02),
      mats.ceramic,
      trackGeo
    )
    front.position.set(0.06, 0.04, 0.08)

    const head = addSculptedMesh(
      front,
      new THREE.BoxGeometry(0.76, 0.18, 0.06),
      mats.accent,
      trackGeo
    )
    head.position.set(0, 0.4, 0.07)

    ;[0.12, -0.1, -0.32].forEach((ly) => {
      const ln = addSculptedMesh(
        front,
        new THREE.BoxGeometry(0.76, 0.09, 0.04),
        mats.softGray,
        trackGeo
      )
      ln.position.set(0, ly, 0.068)
    })

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y = Math.sin(elapsed * 0.8) * 0.24 + hover * 0.36
        front.position.z =
          0.08 + Math.sin(elapsed * 1.8) * 0.06 + hover * 0.14
      },
      dispose: cleanup,
    }
  }

  if (kind === "res-makesta") {
    const { scene, camera, root } = createBaseScene([3.9, 3.2, 4.0], 25)
    const cover = addSculptedMesh(
      root,
      createRoundedSlabGeometry(1.24, 1.44, 0.26, 0.16, 0.028),
      mats.accent,
      trackGeo
    )
    const badge = addSculptedMesh(
      cover,
      createRoundedSlabGeometry(0.74, 0.42, 0.08, 0.08, 0.014),
      mats.ceramic,
      trackGeo
    )
    badge.position.set(0.08, 0.18, 0.14)

    const spine = addSculptedMesh(
      cover,
      createRoundedSlabGeometry(0.22, 1.42, 0.3, 0.08, 0.018),
      mats.gold,
      trackGeo
    )
    spine.position.set(-0.54, 0, 0)

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y = -0.22 + Math.sin(elapsed * 0.8) * 0.26 + hover * 0.4
        root.position.y = Math.sin(elapsed * 1.6) * 0.06 + hover * 0.08
      },
      dispose: cleanup,
    }
  }

  if (kind === "res-logo") {
    const { scene, camera, root } = createBaseScene([4.0, 3.2, 4.0], 25)
    const outer = addSculptedMesh(
      root,
      new THREE.OctahedronGeometry(0.78, 0),
      mats.accent,
      trackGeo
    )
    const ring = addSculptedMesh(
      root,
      new THREE.TorusGeometry(0.92, 0.075, 10, 28),
      mats.gold,
      trackGeo
    )
    ring.rotation.x = Math.PI / 2.3

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover, hoverTime }) => {
        outer.rotation.y = elapsed * 0.75 + hoverTime * 0.85
        outer.rotation.x = Math.sin(elapsed * 0.9) * 0.25
        ring.rotation.z = elapsed * 0.65
        root.position.y = Math.sin(elapsed * 1.6) * 0.06 + hover * 0.08
      },
      dispose: cleanup,
    }
  }

  if (kind === "res-peraturan") {
    const { scene, camera, root } = createBaseScene([4.0, 3.4, 4.1], 25)
    const book = addSculptedMesh(
      root,
      createRoundedTileGeometry(1.28, 1.5, 0.36, 0.12, 0.026),
      mats.ceramic,
      trackGeo
    )
    const topCover = addSculptedMesh(
      book,
      createRoundedTileGeometry(1.32, 1.54, 0.1, 0.12, 0.02),
      mats.accent,
      trackGeo
    )
    topCover.position.y = 0.19

    const bookmark = addSculptedMesh(
      book,
      new THREE.BoxGeometry(0.24, 0.06, 0.48),
      mats.gold,
      trackGeo
    )
    bookmark.position.set(0.26, 0.02, 0.78)

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y = Math.sin(elapsed * 0.75) * 0.28 + hover * 0.36
        topCover.position.y =
          0.19 + hover * 0.09 + Math.sin(elapsed * 1.7) * 0.03
      },
      dispose: cleanup,
    }
  }

  if (kind === "res-sp") {
    const { scene, camera, root } = createBaseScene([4.0, 3.4, 4.1], 25)
    addSculptedMesh(
      root,
      createRoundedTileGeometry(1.5, 1.22, 0.22, 0.18, 0.03),
      mats.ceramic,
      trackGeo
    )
    const seal = addSculptedMesh(
      root,
      new THREE.CylinderGeometry(0.36, 0.36, 0.14, 20),
      mats.accent,
      trackGeo
    )
    seal.position.y = 0.34

    const rim = addSculptedMesh(
      seal,
      new THREE.TorusGeometry(0.36, 0.04, 8, 22),
      mats.gold,
      trackGeo
    )
    rim.rotation.x = Math.PI / 2

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y = Math.sin(elapsed * 0.7) * 0.24 + hover * 0.32
        seal.position.y = 0.3 + Math.sin(elapsed * 2.1) * 0.1 + hover * 0.14
        seal.rotation.y = elapsed * 1.2
      },
      dispose: cleanup,
    }
  }

  if (kind === "res-lakmud") {
    const { scene, camera, root } = createBaseScene([3.9, 3.2, 4.0], 25)
    const board = addSculptedMesh(
      root,
      createRoundedSlabGeometry(1.24, 1.5, 0.14, 0.16, 0.024),
      mats.ceramic,
      trackGeo
    )
    const clip = addSculptedMesh(
      board,
      createRoundedSlabGeometry(0.58, 0.24, 0.2, 0.08, 0.018),
      mats.gold,
      trackGeo
    )
    clip.position.set(0, 0.72, 0.04)

    const items: THREE.Mesh[] = []
    ;[0.32, 0, -0.32].forEach((iy, idx) => {
      const box = addSculptedMesh(
        board,
        new THREE.BoxGeometry(0.22, 0.22, 0.1),
        idx < 2 ? mats.accent : mats.softAccent,
        trackGeo
      )
      box.position.set(-0.32, iy, 0.1)
      items.push(box)

      const ln = addSculptedMesh(
        board,
        new THREE.BoxGeometry(0.56, 0.1, 0.06),
        mats.softGray,
        trackGeo
      )
      ln.position.set(0.16, iy, 0.08)
    })

    return {
      scene,
      camera,
      root,
      update: ({ elapsed, hover }) => {
        root.rotation.y = Math.sin(elapsed * 0.75) * 0.24 + hover * 0.34
        items.forEach((it, idx) => {
          it.position.z =
            0.1 +
            Math.max(0, Math.sin(elapsed * 2 + idx * 1.1)) *
              (0.06 + hover * 0.08)
        })
      },
      dispose: cleanup,
    }
  }

  const { scene, camera, root } = createBaseScene([4.2, 3.1, 4.3], 26)
  addContactShadow(root, 1.15, -0.82, trackGeo, trackMat)

  const folderBack = addSculptedMesh(
    root,
    createRoundedSlabGeometry(1.52, 1.18, 0.16, 0.18, 0.03),
    mats.emerald,
    trackGeo
  )
  folderBack.position.set(-0.08, 0, -0.18)

  const tab = addSculptedMesh(
    folderBack,
    createRoundedSlabGeometry(0.62, 0.24, 0.14, 0.07, 0.018),
    mats.emerald,
    trackGeo
  )
  tab.position.set(-0.36, 0.62, 0)

  const sheet = addSculptedMesh(
    root,
    createRoundedSlabGeometry(1.22, 1.14, 0.09, 0.12, 0.018),
    mats.ceramic,
    trackGeo
  )
  sheet.position.set(0, 0.14, 0)

  const folderFront = addSculptedMesh(
    root,
    createRoundedSlabGeometry(1.52, 0.94, 0.14, 0.18, 0.028),
    mats.softAccent,
    trackGeo
  )
  folderFront.position.set(0.06, -0.12, 0.18)

  const badge = addSculptedMesh(
    root,
    new THREE.CylinderGeometry(0.32, 0.32, 0.12, 20),
    mats.gold,
    trackGeo
  )
  badge.rotation.x = Math.PI / 2
  badge.position.set(0.62, -0.34, 0.34)

  return {
    scene,
    camera,
    root,
    update: ({ elapsed, hover }) => {
      root.rotation.y = Math.sin(elapsed * 0.7) * 0.24 + hover * 0.32
      sheet.position.y = 0.14 + Math.sin(elapsed * 1.8) * 0.12 + hover * 0.16
      badge.position.y = -0.34 + Math.cos(elapsed * 2) * 0.08
      badge.rotation.z = Math.sin(elapsed * 1.5) * 0.24
    },
    dispose: cleanup,
  }
}
