'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { type Group, MathUtils, type Mesh, PMREMGenerator, Vector3 } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

import { GlassesModel } from './glasses-model'

/** Resting pose, slightly turned to show one temple */
const BASE_ROTATION = { x: 0.11, y: -0.48 }
/** How far the mouse can turn the glasses from that pose, in radians */
const RANGE = { x: 0.16, y: 0.34 }
/** Width of the model, plus some air around it */
const MODEL_WIDTH = 5.9
/** How long the glasses take to grow into place when they appear, in seconds */
const APPEAR_DURATION = 0.9

/** Soft studio reflections, generated locally to avoid downloading an HDR */
const StudioEnvironment = () => {
  const gl = useThree(state => state.gl)
  const scene = useThree(state => state.scene)
  const invalidate = useThree(state => state.invalidate)

  useEffect(() => {
    const generator = new PMREMGenerator(gl)
    const target = generator.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = target.texture
    invalidate()

    return () => {
      scene.environment = null
      target.dispose()
      generator.dispose()
    }
  }, [gl, scene, invalidate])

  return null
}

interface SceneProps {
  /** One element per lens, clipped to the lens outline to blur what is behind it */
  blurLayers: React.RefObject<(HTMLDivElement | null)[]>
}

const Scene = ({ blurLayers }: SceneProps) => {
  const isReady = useRef(false)
  /** Progress of the entrance animation, from 0 to 1 */
  const appear = useRef(0)
  const group = useRef<Group>(null)
  const lenses = useRef<(Mesh | null)[]>([])
  /** Where the glasses should turn to, set by the mouse or by the scroll */
  const pointer = useRef({ x: 0, y: 0 })
  const invalidate = useThree(state => state.invalidate)
  const viewport = useThree(state => state.viewport)

  useEffect(() => {
    // Touch screens have no hovering pointer, so the page scroll turns the glasses there
    if (window.matchMedia('(pointer: coarse)').matches) {
      const handleScroll = () => {
        // The full turn happens while the glasses are still on screen
        const progress = MathUtils.clamp(window.scrollY / (window.innerHeight * 0.5), 0, 1)
        pointer.current.x = progress * 4
        pointer.current.y = progress * 0.8
        invalidate()
      }
      handleScroll()
      window.addEventListener('scroll', handleScroll, { passive: true })
      return () => window.removeEventListener('scroll', handleScroll)
    }

    // Listen on the window: the canvas sits on top of the page and ignores the pointer
    const handleMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
      invalidate()
    }
    window.addEventListener('pointermove', handleMove)
    return () => window.removeEventListener('pointermove', handleMove)
  }, [invalidate])

  // On narrow screens the glasses need more side room and sit closer to the headline
  const isNarrow = viewport.width / viewport.height < 1.4
  const modelWidth = isNarrow ? MODEL_WIDTH + 0.5 : MODEL_WIDTH
  const baseScale = Math.min(viewport.width / modelWidth, viewport.height / 4.1)

  useFrame(({ camera, scene, size }, delta) => {
    if (!group.current) return

    // The reflections are set up after mounting: the entrance waits for them
    if (scene.environment) isReady.current = true

    const { rotation } = group.current
    const targetX = BASE_ROTATION.x + pointer.current.y * RANGE.x
    const targetY = BASE_ROTATION.y + pointer.current.x * RANGE.y
    // `delta` is huge after an idle period, so it is capped to keep the motion smooth
    const step = Math.min(delta, 1 / 30)

    // Grow from nothing, slowing down at the end
    if (isReady.current && appear.current < 1) {
      appear.current = Math.min(appear.current + step / APPEAR_DURATION, 1)
      invalidate()
    }
    group.current.scale.setScalar(baseScale * (1 - (1 - appear.current) ** 3))

    rotation.x = MathUtils.damp(rotation.x, targetX, 5, step)
    rotation.y = MathUtils.damp(rotation.y, targetY, 5, step)

    // Frames are rendered on demand: keep going until the glasses settle
    if (Math.abs(rotation.x - targetX) + Math.abs(rotation.y - targetY) > 0.001) invalidate()

    group.current.updateWorldMatrix(true, true)
    camera.updateMatrixWorld()

    const point = new Vector3()
    lenses.current.forEach((mesh, index) => {
      const layer = blurLayers.current[index]
      if (!mesh || !layer) return

      const positions = mesh.geometry.getAttribute('position')
      // The vertices of a flat ShapeGeometry without holes are its contour, in order
      const polygon: string[] = []

      for (let i = 0; i < positions.count; i += 2) {
        point.fromBufferAttribute(positions, i).applyMatrix4(mesh.matrixWorld).project(camera)
        const x = ((point.x + 1) / 2) * size.width
        const y = ((1 - point.y) / 2) * size.height
        polygon.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`)
      }
      layer.style.clipPath = `polygon(${polygon.join(',')})`
      layer.style.visibility = 'visible'
    })
  })

  return (
    <group
      ref={group}
      rotation={[BASE_ROTATION.x, BASE_ROTATION.y, 0]}
      position={[isNarrow ? -viewport.width * 0.03 : 0, -viewport.height * (isNarrow ? 0.07 : 0.11), 0]}
    >
      <GlassesModel
        onLens={(index, mesh) => {
          lenses.current[index] = mesh
        }}
      />
    </group>
  )
}

export const GlassesCanvas = ({ blurLayers }: SceneProps) => (
  <Canvas
    className='glasses-fade'
    frameloop='demand'
    dpr={[1, 2]}
    camera={{ position: [0, 0, 12], fov: 26 }}
    gl={{ alpha: true, antialias: true }}
    style={{ pointerEvents: 'none' }}
  >
    <StudioEnvironment />
    <directionalLight position={[3, 4, 5]} intensity={1.2} />
    <Scene blurLayers={blurLayers} />
  </Canvas>
)
