export type CategoryId = 'rectangulares' | 'redondas' | 'cat-eyes' | 'aviador'

export type FaceShapeId =
  | 'ovalado'
  | 'redondo'
  | 'cuadrado'
  | 'alargado'
  | 'corazon'
  | 'diamante'
  | 'triangular'

export interface ImageAsset {
  src: string
  width: number
  height: number
}

export interface Product {
  /** Unique per variant: several variants share the same `code` */
  id: string
  /** Reference used by the catalog and in WhatsApp inquiries */
  code: string
  /** Name as printed in the catalog */
  name: string
  color: string
  images: {
    front: ImageAsset
    angle: ImageAsset
    model: ImageAsset
  }
}

export interface Category {
  id: CategoryId
  name: string
  description: string
  products: Product[]
}

export interface FaceShape {
  id: FaceShapeId
  name: string
  description: string
  recommendation: string
  image: ImageAsset
  /** Product codes; a code may match several variants */
  references: string[]
}
