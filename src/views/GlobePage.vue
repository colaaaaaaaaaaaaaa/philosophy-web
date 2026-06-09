<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
// @ts-ignore
import * as THREE from 'https://unpkg.com/three@0.157.0/build/three.module.js'
import { getAllPhilosophers, regionMap } from '../data'

const router = useRouter()
const container = ref<HTMLElement>()
const hovered = ref('')

const regionCoords: Record<string, [number, number]> = {
  british: [55, -3], french: [47, 2], german: [51, 10], russian: [55, 38],
  american: [40, -100], chinese: [35, 105], japanese: [36, 138], indian: [20, 78],
  greek: [38, 24], italian: [42, 12], argentine: [-34, -64], colombian: [4, -72],
  chilean: [-35, -70], peruvian: [-10, -76], portuguese: [39, -8], czech: [50, 14],
  turkish: [39, 35], canadian: [56, -106], norwegian: [60, 10], swedish: [60, 18],
  egyptian: [26, 30], southafrican: [-30, 25], spanish: [40, -4], danish: [56, 10],
  dutch: [52, 5], roman: [42, 12],
}

function latLonToVec3(lat: number, lon: number, r: number) {
  const phi = (90 - lat) * Math.PI / 180
  const theta = (lon + 180) * Math.PI / 180
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta))
}

onMounted(() => {
  if (!container.value) return
  const el = container.value
  const W = el.clientWidth
  const H = el.clientHeight
  const R = 1.2

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 10)
  camera.position.set(0, 0, 3.5)

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
  renderer.setSize(W, H)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x0a1128)
  el.appendChild(renderer.domElement)

  // Beautiful star field
  const starsGeo = new THREE.BufferGeometry()
  const count = 2000
  const posArray = new Float32Array(count * 3)
  for (let i = 0; i < count * 3; i += 3) {
    const r = 6 + Math.random() * 6
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    posArray[i] = r * Math.sin(phi) * Math.cos(theta)
    posArray[i + 1] = r * Math.sin(phi) * Math.sin(theta)
    posArray[i + 2] = r * Math.cos(phi)
  }
  starsGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3))
  const stars = new THREE.Points(starsGeo, new THREE.PointsMaterial({ color: 0xaaccff, size: 0.04, transparent: true, opacity: 0.7 }))
  scene.add(stars)

  // Globe
  const globeGeo = new THREE.SphereGeometry(R, 64, 64)
  const globe = new THREE.Mesh(globeGeo, new THREE.MeshStandardMaterial({ color: 0x224466, roughness: 0.5, metalness: 0.05 }))
  // Composite texture: satellite photo + SVG borders/labels
  const compositeCanvas = document.createElement('canvas')
  compositeCanvas.width = 4096; compositeCanvas.height = 2048
  const cctx = compositeCanvas.getContext('2d')!

  function applyTexture() {
    const tex = new THREE.CanvasTexture(compositeCanvas)
    const mat = globe.material as THREE.MeshStandardMaterial
    mat.map = tex
    mat.color.set(0xffffff)
    mat.roughness = 0.4
    mat.needsUpdate = true
  }

  // Try NASA Blue Marble first, fallback to colored ocean
  const satImg = new Image()
  satImg.crossOrigin = 'anonymous'
  satImg.onload = () => {
    cctx.drawImage(satImg, 0, 0, 4096, 2048)
    // Overlay SVG borders if loaded
    if (svgLoaded) { cctx.drawImage(svgImg, 0, 0, 4096, 2048) }
    applyTexture()
  }
  satImg.onerror = () => {
    // Fallback: just SVG on dark ocean
    cctx.fillStyle = '#1a3355'; cctx.fillRect(0, 0, 4096, 2048)
    if (svgLoaded) { cctx.drawImage(svgImg, 0, 0, 4096, 2048) }
    applyTexture()
  }
  satImg.src = 'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg'

  let svgLoaded = false
  const svgImg = new Image()
  svgImg.onload = () => {
    svgLoaded = true
    // If satellite already loaded or failed, apply now
    if (satImg.complete) {
      if (satImg.naturalWidth > 0) { cctx.drawImage(svgImg, 0, 0, 4096, 2048) }
      applyTexture()
    }
  }
  svgImg.src = '/world-map.svg'

  const pivot = new THREE.Group()
  pivot.add(globe)
  scene.add(pivot)

  // Atmosphere glow
  const atmoGeo = new THREE.SphereGeometry(R * 1.01, 64, 64)
  const atmoMat = new THREE.ShaderMaterial({
    uniforms: {},
    vertexShader: `varying vec3 vNormal; void main() { vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying vec3 vNormal; void main() { float i = pow(0.65 - dot(vNormal, vec3(0.,0.,1.)), 3.5); gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * i; }`,
    transparent: true, blending: THREE.AdditiveBlending,
  })
  const atmo = new THREE.Mesh(atmoGeo, atmoMat)
  pivot.add(atmo)

  // Brighter lighting
  scene.add(new THREE.AmbientLight(0x446688, 3))
  const sun = new THREE.DirectionalLight(0xffeedd, 4)
  sun.position.set(5, 2, 5)
  scene.add(sun)
  const fill = new THREE.DirectionalLight(0x4466aa, 1.5)
  fill.position.set(-3, 1, -3)
  scene.add(fill)

  // Region markers with glow rings
  const all = getAllPhilosophers().filter(p => p.region)
  const regionGroups = new Map<string, typeof all>()
  for (const p of all) {
    const arr = regionGroups.get(p.region!) || []
    arr.push(p)
    regionGroups.set(p.region!, arr)
  }

  const markers: THREE.Mesh[] = []
  for (const [region, coords] of Object.entries(regionCoords)) {
    const group = regionGroups.get(region)
    if (!group || group.length === 0) continue
    const pos = latLonToVec3(coords[0], coords[1], R * 1.06)
    const hasWriter = group.some(p => (p as any).type === 'writer')
    const hasPhilosopher = group.some(p => !(p as any).type || (p as any).type !== 'writer')
    const color = hasWriter && hasPhilosopher ? 0xffcc66 : hasWriter ? 0xff9966 : 0x66ccff
    const size = Math.min(0.04, 0.025 + group.length * 0.003)

    // Glow ring
    const ringGeo = new THREE.RingGeometry(size * 0.6, size * 1.5, 32)
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5, side: THREE.DoubleSide }))
    ring.position.copy(pos)
    ring.lookAt(new THREE.Vector3(0, 0, 0))
    globe.add(ring)

    // Central dot
    const dotGeo = new THREE.SphereGeometry(size * 0.5, 16, 16)
    const dot = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color }))
    dot.position.copy(pos)
    dot.userData = { region }
    globe.add(dot)
    markers.push(dot)
  }

  // Arcball-style rotation
  const raycaster = new THREE.Raycaster()
  const mouse = new THREE.Vector2()
  let isDragging = false
  let prevX = 0, prevY = 0
  const dragSpeed = 0.3

  el.addEventListener('pointerdown', (e) => {
    isDragging = false
    prevX = e.clientX; prevY = e.clientY
  })
  el.addEventListener('pointermove', (e) => {
    if (e.buttons === 1) {
      const dx = (e.clientX - prevX) / el.clientWidth
      const dy = (e.clientY - prevY) / el.clientHeight
      // Horizontal drag: rotate around world Y
      pivot.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), dx * Math.PI * dragSpeed)
      // Vertical drag: rotate around camera's right vector
      const right = new THREE.Vector3(1, 0, 0)
      right.applyQuaternion(camera.quaternion)
      pivot.rotateOnWorldAxis(right, dy * Math.PI * dragSpeed)
      if (Math.abs(e.clientX - prevX) > 2 || Math.abs(e.clientY - prevY) > 2) isDragging = true
      prevX = e.clientX; prevY = e.clientY
    }
    // Hover detection
    const rect = el.getBoundingClientRect()
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    raycaster.setFromCamera(mouse, camera)
    const hits = raycaster.intersectObjects(markers)
    if (hits.length > 0) {
      const r = hits[0].object.userData.region
      const cnt = regionGroups.get(r)?.length || 0
      hovered.value = `${regionMap.get(r)?.label || r} · ${cnt}人`
      el.style.cursor = 'pointer'
    } else {
      hovered.value = ''
      el.style.cursor = e.buttons === 1 ? 'grabbing' : ''
    }
  })
  el.addEventListener('click', (e) => {
    if (isDragging) return
    const rect = el.getBoundingClientRect()
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    raycaster.setFromCamera(mouse, camera)
    const hits = raycaster.intersectObjects(markers)
    if (hits.length > 0) {
      router.push(`/region/${hits[0].object.userData.region}`)
    }
  })

  window.addEventListener('resize', () => {
    const w = el.clientWidth, h = el.clientHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
  })

  function animate() {
    requestAnimationFrame(animate)
    stars.rotateY(0.0001)
    renderer.render(scene, camera)
  }
  animate()

  onUnmounted(() => { renderer.dispose() })
})
</script>

<template>
  <div class="globe-page">
    <div class="globe-container" ref="container">
      <div class="globe-tooltip" v-if="hovered">{{ hovered }}</div>
      <div class="globe-hint">拖拽旋转 · 点击跳转</div>
    </div>
  </div>
</template>

<style>
.globe-page {
  width: 100%;
  height: 100vh;
  margin: 0;
  margin-top: calc(-1 * var(--header-height));
  overflow: hidden;
  background: #0a1128;
}

.globe-page canvas {
  display: block !important;
}

.globe-container {
  width: 100%;
  height: 100%;
  position: relative;
}

.globe-hint {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(255, 255, 255, 0.35);
  font-size: 0.8rem;
  letter-spacing: 0.06em;
  pointer-events: none;
}

.globe-tooltip {
  position: absolute;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  color: #fff;
  font-size: 1rem;
  background: rgba(0, 0, 0, 0.55);
  padding: 6px 18px;
  border-radius: 20px;
  pointer-events: none;
  white-space: nowrap;
}
</style>
