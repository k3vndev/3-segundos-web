import { useMemo } from 'react'
import { DoubleSide, type Mesh } from 'three'

import {
  createBridgeGeometry,
  createLensGeometry,
  createRimGeometry,
  createTempleGeometries,
  getLensContours,
  LENS_X
} from './glasses-geometry'

const SIDES = [-1, 1] as const

const Acetate = () => (
  <meshPhysicalMaterial color='#050505' roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} />
)

interface Props {
  /** Receives the mesh of each lens, so its on-screen outline can be measured */
  onLens: (index: number, mesh: Mesh | null) => void
}

export const GlassesModel = ({ onLens }: Props) => {
  const parts = useMemo(
    () =>
      SIDES.map(side => {
        const contours = getLensContours(side)
        return {
          side,
          rim: createRimGeometry(contours),
          lens: createLensGeometry(contours.inner),
          temple: createTempleGeometries(side)
        }
      }),
    []
  )
  const bridge = useMemo(createBridgeGeometry, [])

  return (
    <group position-z={0.6}>
      {parts.map(({ side, rim, lens, temple }, index) => (
        <group key={side}>
          <group position-x={side * LENS_X}>
            <mesh geometry={rim}>
              <Acetate />
            </mesh>
            <mesh geometry={lens} ref={mesh => onLens(index, mesh)}>
              <meshPhysicalMaterial
                color='#ffffff'
                roughness={0.02}
                transparent
                opacity={0.1}
                envMapIntensity={2.5}
                depthWrite={false}
                side={DoubleSide}
              />
            </mesh>
          </group>

          <mesh geometry={temple.endPiece}>
            <Acetate />
          </mesh>
          <mesh geometry={temple.shaft}>
            <meshStandardMaterial color='#c9c9cc' metalness={1} roughness={0.28} />
          </mesh>
          <mesh geometry={temple.tip}>
            <Acetate />
          </mesh>
        </group>
      ))}

      <mesh geometry={bridge}>
        <Acetate />
      </mesh>
    </group>
  )
}
