import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, el.clientWidth / el.clientHeight, 0.1, 1000)
    camera.position.set(0, 0, 28)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(el.clientWidth, el.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    // Mouse tracking
    const mouse = { x: 0, y: 0 }
    const handleMouse = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouse)

    // Accent colour
    const ACCENT = new THREE.Color(0xc8f53a)

    // --- NODE GRAPH (Data pipeline DAG) ---
    const nodePositions = [
      [-10, 2, 0],   // S3 Raw
      [-10, -3, 0],  // Kafka
      [-2, 0, 0],    // Spark ETL (hub)
      [6, 4, 2],     // Snowflake
      [6, -4, -2],   // BigQuery
      [14, 0, 0],    // dbt Models
    ]

    const nodeMeshes = []
    const glowMeshes = []

    nodePositions.forEach((pos, i) => {
      const isKey = [0, 2, 5].includes(i)

      // Outer glow sphere
      const glowGeo = new THREE.SphereGeometry(isKey ? 1.2 : 0.8, 16, 16)
      const glowMat = new THREE.MeshBasicMaterial({
        color: ACCENT,
        transparent: true,
        opacity: isKey ? 0.08 : 0.04,
        side: THREE.BackSide,
      })
      const glowMesh = new THREE.Mesh(glowGeo, glowMat)
      glowMesh.scale.setScalar(2.5)
      glowMesh.position.set(...pos)
      scene.add(glowMesh)
      glowMeshes.push({ mesh: glowMesh, baseScale: 2.5 })

      // Core node sphere
      const geo = new THREE.SphereGeometry(isKey ? 0.55 : 0.35, 24, 24)
      const mat = new THREE.MeshStandardMaterial({
        color: isKey ? ACCENT : new THREE.Color(0x555555),
        emissive: isKey ? ACCENT : new THREE.Color(0x333333),
        emissiveIntensity: isKey ? 0.6 : 0.3,
        roughness: 0.2,
        metalness: 0.8,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(...pos)
      scene.add(mesh)
      nodeMeshes.push({ mesh, isKey, phase: Math.random() * Math.PI * 2 })
    })

    // Edges (tubes between nodes)
    const edges = [[0,2],[1,2],[2,3],[2,4],[3,5],[4,5]]
    const edgeMeshes = []
    edges.forEach(([a, b]) => {
      const p1 = new THREE.Vector3(...nodePositions[a])
      const p2 = new THREE.Vector3(...nodePositions[b])
      const mid = p1.clone().lerp(p2, 0.5)
      mid.z += 1

      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2)
      const tubePath = new THREE.TubeGeometry(curve, 20, 0.04, 8, false)
      const isAccent = [0,2,5].some(k => [a,b].includes(k))
      const mat = new THREE.MeshBasicMaterial({
        color: isAccent ? ACCENT : new THREE.Color(0x333333),
        transparent: true,
        opacity: isAccent ? 0.5 : 0.2,
      })
      const tube = new THREE.Mesh(tubePath, mat)
      scene.add(tube)
      edgeMeshes.push({ mesh: tube, isAccent })
    })

    // Animated data particles along edges
    const dataParticles = []
    edges.forEach(([a, b]) => {
      const p1 = new THREE.Vector3(...nodePositions[a])
      const p2 = new THREE.Vector3(...nodePositions[b])
      const mid = p1.clone().lerp(p2, 0.5)
      mid.z += 1
      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2)

      for (let i = 0; i < 2; i++) {
        const geo = new THREE.SphereGeometry(0.09, 8, 8)
        const mat = new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.85 })
        const m = new THREE.Mesh(geo, mat)
        scene.add(m)
        dataParticles.push({ mesh: m, curve, progress: Math.random(), speed: 0.003 + Math.random() * 0.004 })
      }
    })

    // Floating ambient particles
    const particleCount = 180
    const pGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30
      sizes[i] = Math.random() * 2 + 0.5
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    pGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const pMat = new THREE.PointsMaterial({
      color: ACCENT,
      size: 0.08,
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambientLight)
    const pointLight = new THREE.PointLight(0xc8f53a, 3, 50)
    pointLight.position.set(0, 5, 10)
    scene.add(pointLight)
    const pointLight2 = new THREE.PointLight(0x3c8cff, 1.5, 40)
    pointLight2.position.set(-15, -5, 5)
    scene.add(pointLight2)

    // Animation
    let animFrame
    const clock = new THREE.Clock()

    const animate = () => {
      animFrame = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Camera gentle parallax with mouse
      camera.position.x += (mouse.x * 3 - camera.position.x) * 0.03
      camera.position.y += (mouse.y * 2 - camera.position.y) * 0.03
      camera.lookAt(2, 0, 0)

      // Pulsing nodes
      nodeMeshes.forEach(({ mesh, isKey, phase }) => {
        const pulse = 0.95 + 0.05 * Math.sin(t * 1.5 + phase)
        mesh.scale.setScalar(pulse)
      })

      // Glow pulse
      glowMeshes.forEach(({ mesh, baseScale }, i) => {
        mesh.scale.setScalar(baseScale + 0.5 * Math.sin(t * 0.8 + i))
        mesh.material.opacity = 0.05 + 0.04 * Math.sin(t * 1.2 + i)
      })

      // Data particles stream along edges
      dataParticles.forEach(p => {
        p.progress += p.speed
        if (p.progress >= 1) p.progress = 0
        const pos = p.curve.getPoint(p.progress)
        p.mesh.position.copy(pos)
        p.mesh.material.opacity = 0.5 + 0.5 * Math.sin(p.progress * Math.PI)
      })

      // Rotate ambient particles slowly
      particles.rotation.y = t * 0.03
      particles.rotation.x = t * 0.01

      // Floating light movement
      pointLight.position.x = Math.sin(t * 0.4) * 10
      pointLight.position.y = Math.cos(t * 0.3) * 6

      renderer.render(scene, camera)
    }
    animate()

    // Resize
    const handleResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(el.clientWidth, el.clientHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('mousemove', handleMouse)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    />
  )
}
