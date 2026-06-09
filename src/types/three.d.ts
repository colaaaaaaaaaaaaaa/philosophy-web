declare module 'three' {
  export class Vector2 {
    constructor(x?: number, y?: number)
    x: number; y: number
    set(x: number, y: number): this
  }
  export class Vector3 {
    constructor(x?: number, y?: number, z?: number)
    x: number; y: number; z: number
    set(x: number, y: number, z: number): this
    clone(): this
    copy(v: Vector3): this
  }
  export class Matrix4 {
    elements: number[]
  }
  export class Quaternion {}
  export class Euler {}
  export class Layers {}
  export class Object3D {
    position: Vector3
    rotation: Euler
    quaternion: Quaternion
    scale: Vector3
    matrix: Matrix4
    matrixWorld: Matrix4
    layers: Layers
    visible: boolean
    userData: Record<string, any>
    add(...objects: Object3D[]): this
    remove(...objects: Object3D[]): this
    rotateOnWorldAxis(axis: Vector3, angle: number): this
    rotateY(angle: number): this
    rotateX(angle: number): this
    rotateZ(angle: number): this
  }
  export class BufferGeometry {
    setAttribute(name: string, attribute: BufferAttribute): this
    computeVertexNormals(): void
  }
  export class BufferAttribute {
    constructor(array: ArrayLike<number>, itemSize: number)
    array: ArrayLike<number>
    itemSize: number
    count: number
  }
  export class Float32BufferAttribute extends BufferAttribute {
    constructor(array: ArrayLike<number>, itemSize: number)
  }
  export class Material {
    visible: boolean
    transparent: boolean
    opacity: number
    dispose(): void
  }
  export class MeshBasicMaterial extends Material {
    constructor(params?: { color?: number; map?: Texture; transparent?: boolean; opacity?: number })
    color: Color
  }
  export class MeshPhongMaterial extends Material {
    constructor(params?: { color?: number; map?: Texture; shininess?: number; specular?: Color; transparent?: boolean; opacity?: number })
    color: Color
  }
  export class ShaderMaterial extends Material {
    constructor(params?: { uniforms?: any; vertexShader?: string; fragmentShader?: string; transparent?: boolean; blending?: number })
    uniforms: any
  }
  export class PointsMaterial extends Material {
    constructor(params?: { color?: number; size?: number; transparent?: boolean; opacity?: number; map?: Texture })
  }
  export class Mesh extends Object3D {
    constructor(geometry?: BufferGeometry, material?: Material | Material[])
    geometry: BufferGeometry
    material: Material | Material[]
  }
  export class Points extends Object3D {
    constructor(geometry?: BufferGeometry, material?: Material)
    geometry: BufferGeometry
    material: Material | Material[]
  }
  export class Group extends Object3D {}
  export class Scene extends Object3D {}
  export class Camera extends Object3D {
    matrixWorldInverse: Matrix4
    projectionMatrix: Matrix4
  }
  export class PerspectiveCamera extends Camera {
    constructor(fov?: number, aspect?: number, near?: number, far?: number)
    aspect: number
    fov: number
    near: number
    far: number
    updateProjectionMatrix(): void
  }
  export class SphereGeometry extends BufferGeometry {
    constructor(radius?: number, widthSegments?: number, heightSegments?: number)
  }
  export class Color {
    constructor(r: number | string | Color, g?: number, b?: number)
    r: number; g: number; b: number
  }
  export class Texture {
    dispose(): void
  }
  export class CanvasTexture extends Texture {
    constructor(canvas: HTMLCanvasElement | HTMLImageElement)
  }
  export class WebGLRenderer {
    constructor(params?: { antialias?: boolean; alpha?: boolean; canvas?: HTMLCanvasElement })
    domElement: HTMLCanvasElement
    setSize(w: number, h: number): void
    setPixelRatio(r: number): void
    setClearColor(color: number): void
    render(scene: Scene, camera: Camera): void
    dispose(): void
  }
  export class MeshStandardMaterial extends Material {
    constructor(params?: { map?: Texture; roughness?: number; metalness?: number; color?: number })
  }
  export class Raycaster {
    setFromCamera(coords: Vector2, camera: Camera): void
    intersectObjects(objects: Object3D[], recursive?: boolean): Intersection[]
  }
  export interface Intersection {
    object: Object3D
    distance: number
    point: Vector3
  }
  export class AmbientLight extends Object3D {
    constructor(color?: number | Color, intensity?: number)
  }
  export class DirectionalLight extends Object3D {
    constructor(color?: number | Color, intensity?: number)
    position: Vector3
  }
  export const AdditiveBlending: number
  export const DoubleSide: number
  export class RingGeometry extends BufferGeometry {
    constructor(innerRadius?: number, outerRadius?: number, segments?: number)
  }
}
