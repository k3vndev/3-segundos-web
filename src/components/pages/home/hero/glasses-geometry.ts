import {
  CatmullRomCurve3,
  ExtrudeGeometry,
  Path,
  Shape,
  ShapeGeometry,
  TubeGeometry,
  Vector2,
  Vector3
} from 'three'
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/** Distance from the center of the frame to the center of each lens */
export const LENS_X = 1.2

/** Outline of the left lens (outer side towards -x), modeled after the M17 frame */
const OUTLINE: [number, number][] = [
  [0.62, 0.8],
  [0, 0.87],
  [-0.68, 0.8],
  [-0.99, 0.36],
  [-0.93, -0.28],
  [-0.58, -0.74],
  [0, -0.89],
  [0.57, -0.73],
  [0.9, -0.26],
  [0.95, 0.36]
]

const RIM = 0.08
const SEGMENTS = 96
/** Faces meeting at a smaller angle than this are shaded as one smooth surface */
const CREASE_ANGLE = Math.PI / 3

const toVectors = (points: [number, number, number][]) => points.map(point => new Vector3(...point))

/** Inner and outer contours of one lens; `side` is -1 for the left one and 1 for the right one */
export const getLensContours = (side: -1 | 1) => {
  const curve = new CatmullRomCurve3(toVectors(OUTLINE.map(([x, y]) => [-side * x, y, 0])), true)
  const inner = curve.getSpacedPoints(SEGMENTS).slice(0, -1)

  const outer = inner.map((point, i) => {
    const previous = inner[(i + inner.length - 1) % inner.length]
    const next = inner[(i + 1) % inner.length]
    const normal = new Vector2(next.y - previous.y, previous.x - next.x).normalize()

    // Make the normal point away from the center, whatever the winding of the contour
    if (normal.x * point.x + normal.y * point.y < 0) normal.negate()

    // The top of the rim is thicker than the bottom
    const width = RIM + Math.max(0, point.y) * 0.035
    return new Vector2(point.x + normal.x * width, point.y + normal.y * width)
  })

  return { inner: inner.map(({ x, y }) => new Vector2(x, y)), outer }
}

export const createRimGeometry = ({ inner, outer }: ReturnType<typeof getLensContours>) => {
  const shape = new Shape(outer)
  shape.holes.push(new Path(inner))

  const geometry = new ExtrudeGeometry(shape, {
    depth: 0.08,
    bevelThickness: 0.035,
    bevelSize: 0.022,
    bevelSegments: 5
  })
  // Extruded geometries have one normal per face, which makes reflections look blocky
  return toCreasedNormals(geometry, CREASE_ANGLE).translate(0, 0, -0.04)
}

export const createLensGeometry = (inner: Vector2[]) => new ShapeGeometry(new Shape(inner))

export const createBridgeGeometry = () => {
  const curve = new CatmullRomCurve3(
    toVectors([
      [-0.24, 0.26, 0],
      [-0.12, 0.4, 0.05],
      [0, 0.43, 0.06],
      [0.12, 0.4, 0.05],
      [0.24, 0.26, 0]
    ])
  )
  return new TubeGeometry(curve, 32, 0.065, 16)
}

/** A temple (arm), split into its metal shaft and its acetate tip */
export const createTempleGeometries = (side: -1 | 1) => {
  const hinge = LENS_X + 1.04
  const path = (points: [number, number, number][]) =>
    new CatmullRomCurve3(toVectors(points.map(([x, y, z]) => [side * (hinge + x), y, z])))

  const endPiece = path([
    [-0.04, 0.4, 0],
    [0.12, 0.4, -0.05],
    [0.17, 0.39, -0.35]
  ])
  const shaft = path([
    [0.17, 0.39, -0.35],
    [0.26, 0.37, -1.4],
    [0.3, 0.33, -2.5]
  ])
  const tip = path([
    [0.3, 0.33, -2.5],
    [0.28, 0.2, -3.1],
    [0.22, -0.15, -3.5],
    [0.18, -0.5, -3.75]
  ])

  return {
    endPiece: new TubeGeometry(endPiece, 24, 0.085, 16),
    shaft: new TubeGeometry(shaft, 48, 0.048, 12),
    tip: new TubeGeometry(tip, 48, 0.07, 12)
  }
}
