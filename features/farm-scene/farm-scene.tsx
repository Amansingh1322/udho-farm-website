"use client"

import { useEffect, useLayoutEffect, useMemo, useRef } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"

/**
 * Stylised architectural model of Udho Farm, based on the farm's photographs:
 * a long red-brick poultry house with corrugated roofing, a small entrance
 * annex, blue wall vents, terraced earth banks and wooded hills behind.
 *
 * Purely decorative: rendered behind the hero copy and hidden from assistive tech.
 */

const palette = {
  brick: "#9a4b35",
  brickPier: "#86402d",
  plinth: "#7c6a58",
  roof: "#d8d4cb",
  ridge: "#4f79c4",
  vent: "#2e4f9a",
  earth: "#c7ab80",
  earthDark: "#a8875c",
  terraceTop: "#6f8650",
  hill: "#3f5a33",
  skyTop: "#14301f",
  skyHorizon: "#d9a46b",
  fog: "#8a8a62",
}

/** Deterministic pseudo-random numbers so the scene is identical on every load. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/* ───────────────────────── Sky ───────────────────────── */

function Sky() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          top: { value: new THREE.Color(palette.skyTop) },
          horizon: { value: new THREE.Color(palette.skyHorizon) },
        },
        vertexShader: `varying vec3 vPos; void main() { vPos = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform vec3 top; uniform vec3 horizon; varying vec3 vPos;
          void main() { float h = clamp(vPos.y * 2.2 + 0.08, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.7)), 1.0); }`,
      }),
    [],
  )
  return (
    <mesh material={material} renderOrder={-1}>
      <sphereGeometry args={[400, 32, 16]} />
    </mesh>
  )
}

/* ───────────────────────── Poultry house ───────────────────────── */

const HOUSE = { length: 46, width: 9, wall: 2.7, rise: 1.5, overhang: 0.6 }

/** A pitched roof panel with real corrugations so the low sun picks out the ridges. */
function useCorrugatedRoof(length: number, slopeLength: number) {
  return useMemo(() => {
    const ripple = 0.55
    const segments = Math.round(length / (ripple / 4))
    const geometry = new THREE.PlaneGeometry(length, slopeLength, segments, 1)
    const position = geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i)
      position.setZ(i, Math.sin((x / ripple) * Math.PI * 2) * 0.05)
    }
    geometry.computeVertexNormals()
    return geometry
  }, [length, slopeLength])
}

function PoultryHouse() {
  const { length, width, wall, rise, overhang } = HOUSE
  const halfSpan = width / 2 + overhang
  const slope = Math.hypot(halfSpan, rise)
  const pitch = Math.atan2(rise, halfSpan)
  const roofGeometry = useCorrugatedRoof(length + overhang * 2, slope)

  const piers = useMemo(() => {
    const items: number[] = []
    for (let x = -length / 2; x <= length / 2 + 0.01; x += 3.6) items.push(x)
    return items
  }, [length])

  const gable = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-width / 2, 0)
    shape.lineTo(width / 2, 0)
    shape.lineTo(0, rise)
    shape.closePath()
    return new THREE.ShapeGeometry(shape)
  }, [width, rise])

  return (
    <group>
      {/* Plinth */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[length + 0.3, 0.4, width + 0.3]} />
        <meshStandardMaterial color={palette.plinth} roughness={1} />
      </mesh>
      {/* Brick walls */}
      <mesh position={[0, wall / 2 + 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, wall, width]} />
        <meshStandardMaterial color={palette.brick} roughness={0.95} />
      </mesh>
      {/* Gable ends */}
      {[-1, 1].map((side) => (
        <mesh key={side} geometry={gable} position={[(side * length) / 2, wall + 0.2, 0]} rotation={[0, (side * Math.PI) / 2, 0]} castShadow>
          <meshStandardMaterial color={palette.brick} roughness={0.95} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {/* Brick piers and blue vents along both long walls */}
      {[-1, 1].map((side) => (
        <group key={side} position={[0, 0, (side * width) / 2]}>
          {piers.map((x) => (
            <mesh key={x} position={[x, wall / 2 + 0.2, side * 0.12]} castShadow>
              <boxGeometry args={[0.45, wall, 0.25]} />
              <meshStandardMaterial color={palette.brickPier} roughness={1} />
            </mesh>
          ))}
          {piers.slice(0, -1).map((x) => (
            <mesh key={`v${x}`} position={[x + 1.8, 1.95, side * 0.03]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.26, 0.26, 0.08, 20]} />
              <meshStandardMaterial color={palette.vent} roughness={0.6} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Corrugated roof */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          geometry={roofGeometry}
          position={[0, wall + 0.2 + rise / 2 + 0.06, (side * halfSpan) / 2]}
          rotation={[-Math.PI / 2 + side * pitch, 0, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={palette.roof} roughness={0.55} metalness={0.15} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {/* Blue ridge capping */}
      <mesh position={[0, wall + 0.2 + rise + 0.08, 0]} castShadow>
        <boxGeometry args={[length + overhang * 2, 0.12, 0.7]} />
        <meshStandardMaterial color={palette.ridge} roughness={0.5} />
      </mesh>
      {/* Entrance annex */}
      <group position={[2, 0, width / 2 + 1.6]}>
        <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[3, 2.6, 3.2]} />
          <meshStandardMaterial color={palette.brick} roughness={0.95} />
        </mesh>
        <mesh position={[0, 2.85, 0.15]} rotation={[0.18, 0, 0]} castShadow>
          <boxGeometry args={[3.8, 0.1, 4]} />
          <meshStandardMaterial color={palette.roof} roughness={0.55} metalness={0.15} />
        </mesh>
        <mesh position={[0, 1.05, 1.61]}>
          <planeGeometry args={[1, 2.1]} />
          <meshStandardMaterial color="#2a2a26" roughness={1} />
        </mesh>
      </group>
    </group>
  )
}

/* ───────────────────────── Landscape ───────────────────────── */

/** Wooded hill behind the farm (a half-ellipsoid). */
const HILL = { z: -64, rx: 120, ry: 11, rz: 30, base: 3 }

function Ground() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(260, 260, 90, 90)
    const position = g.attributes.position as THREE.BufferAttribute
    const colors: number[] = []
    const earth = new THREE.Color(palette.earth)
    const grass = new THREE.Color(palette.terraceTop)
    const random = seeded(7)
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i)
      const y = position.getY(i) // becomes -z after rotation
      const distance = Math.hypot(x / 1.6, y)
      const bump = distance > 22 ? Math.sin(x * 0.11) * Math.cos(y * 0.09) * 0.8 : 0
      position.setZ(i, bump)
      const mix = THREE.MathUtils.smoothstep(distance, 18, 40) * 0.85 + random() * 0.1
      const c = earth.clone().lerp(grass, mix)
      colors.push(c.r, c.g, c.b)
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3))
    g.computeVertexNormals()
    return g
  }, [])
  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <meshStandardMaterial vertexColors roughness={1} />
    </mesh>
  )
}

/** Terraced earth banks cut into the hillside behind the house, as on site. */
function Terraces() {
  const steps = [
    { z: -11, y: 1.2, depth: 6, width: 70 },
    { z: -16.5, y: 3.4, depth: 6, width: 78 },
    { z: -22, y: 5.8, depth: 7, width: 90 },
  ]
  return (
    <group>
      {steps.map((step) => (
        <group key={step.z}>
          <mesh position={[0, step.y / 2, step.z]} castShadow receiveShadow>
            <boxGeometry args={[step.width, step.y, step.depth]} />
            <meshStandardMaterial color={palette.earthDark} roughness={1} />
          </mesh>
          <mesh position={[0, step.y + 0.03, step.z]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[step.width, step.depth]} />
            <meshStandardMaterial color={palette.terraceTop} roughness={1} />
          </mesh>
        </group>
      ))}
      {/* Wooded hill rising behind */}
      <mesh position={[0, HILL.base, HILL.z]} scale={[HILL.rx, HILL.ry, HILL.rz]} receiveShadow>
        <sphereGeometry args={[1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={palette.hill} roughness={1} flatShading />
      </mesh>
    </group>
  )
}

/** Instanced low-poly trees: two draw calls for the whole woodland. */
function Trees() {
  const trunks = useRef<THREE.InstancedMesh>(null)
  const canopies = useRef<THREE.InstancedMesh>(null)
  const placements = useMemo(() => {
    const random = seeded(42)
    const items: { x: number; y: number; z: number; s: number }[] = []
    // Woodland on the hill and upper terrace
    for (let i = 0; i < 150; i++) {
      const x = (random() - 0.5) * 150
      const z = -24 - random() * 46
      const onHill = 1 - (x / HILL.rx) ** 2 - ((z - HILL.z) / HILL.rz) ** 2
      const hillY = onHill > 0 ? Math.max(5.8, HILL.base + HILL.ry * Math.sqrt(onHill)) : 5.8
      items.push({ x, y: hillY, z, s: 1.6 + random() * 1.8 })
    }
    // A few trees flanking the site
    for (const [x, z] of [[-34, -4], [-38, 6], [33, -6], [37, 4], [-29, 12], [30, 14]] as const) {
      items.push({ x, y: 0, z, s: 1.4 + random() })
    }
    return items
  }, [])

  useLayoutEffect(() => {
    const matrix = new THREE.Object3D()
    const random = seeded(3)
    const greens = ["#3d5a2e", "#4a6b35", "#556f3a", "#34502a", "#5e7a40"].map((c) => new THREE.Color(c))
    placements.forEach((p, i) => {
      matrix.position.set(p.x, p.y + p.s * 0.9, p.z)
      matrix.scale.set(p.s * 0.18, p.s * 1.8, p.s * 0.18)
      matrix.rotation.set(0, 0, 0)
      matrix.updateMatrix()
      trunks.current?.setMatrixAt(i, matrix.matrix)

      matrix.position.set(p.x, p.y + p.s * 2.4, p.z)
      matrix.scale.set(p.s * (1 + random() * 0.4), p.s * (1.1 + random() * 0.5), p.s * (1 + random() * 0.4))
      matrix.rotation.set(random(), random() * Math.PI, random())
      matrix.updateMatrix()
      canopies.current?.setMatrixAt(i, matrix.matrix)
      canopies.current?.setColorAt(i, greens[Math.floor(random() * greens.length)]!)
    })
    for (const mesh of [trunks.current, canopies.current]) {
      if (!mesh) continue
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
  }, [placements])

  return (
    <group>
      <instancedMesh ref={trunks} args={[undefined, undefined, placements.length]} castShadow>
        <cylinderGeometry args={[0.5, 0.7, 1, 5]} />
        <meshStandardMaterial color="#5a4632" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={canopies} args={[undefined, undefined, placements.length]} castShadow receiveShadow>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.95} flatShading />
      </instancedMesh>
    </group>
  )
}

/** Utility poles along the access track, as seen in the photographs. */
function Poles() {
  return (
    <group>
      {[-26, -10, 8, 24].map((x) => (
        <mesh key={x} position={[x, 3.5, -8.5]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 7, 6]} />
          <meshStandardMaterial color="#6d6a62" roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

/* ───────────────────────── Camera rig ───────────────────────── */

function CameraRig({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  const { camera, size } = useThree()
  const target = useMemo(() => new THREE.Vector3(), [])
  const current = useRef({ angle: 0.25, lift: 0 })

  useFrame((state, delta) => {
    const portrait = size.width / size.height < 1
    const t = state.clock.elapsedTime
    const p = pointer.current ?? { x: 0, y: 0 }
    const goalAngle = 0.28 + Math.sin(t * 0.06) * 0.22 + p.x * 0.18
    const goalLift = p.y * 2.2
    const k = 1 - Math.exp(-delta * 1.6)
    current.current.angle += (goalAngle - current.current.angle) * k
    current.current.lift += (goalLift - current.current.lift) * k

    const radius = portrait ? 150 : 92
    // Keep atmospheric haze consistent whatever the camera distance.
    if (state.scene.fog instanceof THREE.Fog) {
      state.scene.fog.near = radius * 0.75
      state.scene.fog.far = radius * 2.6
    }
    const angle = current.current.angle
    camera.position.set(Math.sin(angle) * radius, (portrait ? 6 : 9) + current.current.lift, Math.cos(angle) * radius)
    // On wide screens, frame the house to the right of the headline.
    // On phones, look below the house so it sits in the upper part of the screen.
    target.set(portrait ? 2 : -14, portrait ? -15 : 7.5, -4)
    camera.lookAt(target)
  })
  return null
}

/* ───────────────────────── Canvas ───────────────────────── */

export default function FarmScene({ onReady }: { onReady?: () => void }) {
  const pointer = useRef({ x: 0, y: 0 })
  const container = useRef<HTMLDivElement>(null)
  const visible = useRef(true)

  // Track the pointer on the window so the canvas never blocks clicks or scrolling.
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    const onMove = (event: PointerEvent) => {
      pointer.current = { x: (event.clientX / window.innerWidth) * 2 - 1, y: (event.clientY / window.innerHeight) * 2 - 1 }
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return (
    <div ref={container} className="absolute inset-0">
      <Canvas
        aria-hidden
        dpr={[1, 1.75]}
        shadows="soft"
        frameloop="always"
        camera={{ fov: 30, near: 1, far: 900, position: [20, 13, 55] }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
        style={{ pointerEvents: "none" }}
        onCreated={({ gl, scene }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.05
          scene.fog = new THREE.Fog(palette.fog, 70, 220)
          // Reveal after the first frame has rendered.
          requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()))
        }}
      >
        <PauseWhenHidden container={container} visible={visible} />
        <Sky />
        <hemisphereLight args={["#f3d9b0", "#4a3b2a", 0.75]} />
        <directionalLight
          position={[-60, 30, 40]}
          intensity={2.6}
          color="#ffcf91"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-60}
          shadow-camera-right={60}
          shadow-camera-top={40}
          shadow-camera-bottom={-40}
          shadow-camera-far={200}
          shadow-bias={-0.0004}
          shadow-normalBias={0.04}
        />
        <Ground />
        <Terraces />
        <Trees />
        <Poles />
        <PoultryHouse />
        <CameraRig pointer={pointer} />
      </Canvas>
    </div>
  )
}

/** Stops rendering when the hero scrolls out of view, to save battery. */
function PauseWhenHidden({ container, visible }: { container: React.RefObject<HTMLDivElement | null>; visible: React.RefObject<boolean> }) {
  const { set } = useThree()
  useEffect(() => {
    const node = container.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      const isVisible = Boolean(entry?.isIntersecting)
      visible.current = isVisible
      set({ frameloop: isVisible ? "always" : "never" })
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [container, visible, set])
  return null
}
