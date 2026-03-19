import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Stars, Sparkles, Html } from '@react-three/drei'
import * as THREE from 'three'

function IntroAnimation() {
  const { camera } = useThree()
  
  // Set initial position far back and high up
  useEffect(() => {
    camera.position.set(0, 20, 40)
    camera.lookAt(0, 0, 0)
  }, [camera])

  useFrame((state, delta) => {
    // Smoothly animate camera to default (0,0,10) position
    // using lerp for an ease-out cinematic arrival
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, delta * 1.5)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0, delta * 1.5)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 10, delta * 1.5)
    
    // Smoothly adjust lookAt so it feels like it's sweeping in
    // Once it gets close to (0,0,10), the rotation zeroes out
    const targetLook = new THREE.Vector3(0, 0, 0)
    camera.lookAt(targetLook)
  })
  
  return null
}

function FloatingDataNodes() {
  const group = useRef()
  // Generate random positions for data nodes
  const DE_TOOLS = ['Snowflake ❄', 'Apache Spark', 'dbt Core', 'Apache Kafka', 'Airflow', 'Python', 'AWS infrastructure', 'PostgreSQL', 'Docker / K8s', 'Feast Store', 'Delta Lake', 'Iceberg', 'Fivetran', 'Snowpipe', 'Great Expectations']
  const nodes = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => {
      // Avoid the center (where the hero text is)
      const xSign = Math.random() > 0.5 ? 1 : -1;
      const xPos = xSign * (15 + Math.random() * 25); // Push 15-40 units left or right
      
      const ySign = Math.random() > 0.5 ? 1 : -1;
      const yPos = ySign * (10 + Math.random() * 20); // Push 10-30 units up or down

      return {
        position: [
          xPos,
          yPos,
          (Math.random() - 0.5) * 20 - 15 // push deeper into the z background
        ],
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
        scale: Math.random() * 0.5 + 0.2,
        speed: Math.random() * 0.2 + 0.1,
        label: i < DE_TOOLS.length ? DE_TOOLS[i] : null
      }
    })
  }, [])

  // Material for the glass-like data nodes
  const material = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#c8f53a',
    emissive: '#1a2a05',
    roughness: 0.1,
    metalness: 0.8,
    transmission: 0.9,
    ior: 1.5,
    thickness: 0.5,
    transparent: true,
    opacity: 0.8
  }), [])

  const geom = useMemo(() => new THREE.IcosahedronGeometry(1, 0), [])

  useFrame(() => {
    if (!group.current) return
    // Scroll driven upward movement
    const scrollY = window.scrollY
    group.current.position.y = scrollY * 0.01 // Adjust multiplier for parallax speed
    group.current.rotation.y = scrollY * 0.0005
  })

  return (
    <group ref={group}>
      {nodes.map((n, i) => (
        <Float key={i} speed={n.speed} rotationIntensity={2} floatIntensity={2}>
          <mesh 
            position={n.position} 
            rotation={n.rotation} 
            scale={n.scale} 
            geometry={geom} 
            material={material} 
          >
            {n.label && (
              <Html distanceFactor={30} center>
                <div style={{ 
                  color: 'rgba(200,245,58,0.4)', 
                  fontFamily: 'var(--font-m)', 
                  fontSize: '7px', 
                  whiteSpace: 'nowrap', 
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  textShadow: '0 0 10px rgba(200,245,58,0.3)',
                  pointerEvents: 'none'
                }}>
                  {n.label}
                </div>
              </Html>
            )}
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function DataStreamLines() {
  const linesRef = useRef()
  
  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.position.y = (window.scrollY * 0.005) % 10
    }
  })

  return (
    <group ref={linesRef}>
      <Sparkles count={200} scale={[20, 40, 10]} size={2} speed={0.4} opacity={0.3} color="#ffffff" />
      <Sparkles count={100} scale={[15, 40, 15]} size={4} speed={0.8} opacity={0.6} color="#c8f53a" />
    </group>
  )
}

function DataCore() {
  const coreRef = useRef()
  const ringRef = useRef()
  
  useFrame(() => {
    if (!coreRef.current || !ringRef.current) return
    const scrollY = window.scrollY
    
    // Slow continuous rotation
    coreRef.current.rotation.y += 0.002
    coreRef.current.rotation.x += 0.001
    
    ringRef.current.rotation.z -= 0.003
    ringRef.current.rotation.x = Math.PI / 2 + (scrollY * 0.0002)

    // Scroll drives the Y position up and down (like jellyfish swimming up)
    // and z position to zoom it slightly
    const yPos = Math.sin(scrollY * 0.001) * 2
    coreRef.current.position.y = yPos
    ringRef.current.position.y = yPos
    
    coreRef.current.position.z = -5 + (scrollY * 0.002)
    ringRef.current.position.z = -5 + (scrollY * 0.002)
  })

  return (
    <group>
      {/* Inner glowing core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[2.5, 2]} />
        <meshPhysicalMaterial 
          color="#c8f53a" 
          emissive="#2a3a05"
          wireframe={true}
          transparent={true}
          opacity={0.3}
        />
        {/* Solid core inside the wireframe */}
        <mesh>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshStandardMaterial color="#000000" roughness={0.2} metalness={0.8} />
        </mesh>
      </mesh>
      
      {/* Outer orbiting data ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[4, 0.02, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
      </mesh>
    </group>
  )
}

export default function GlobalBackground() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <color attach="background" args={['#060606']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#c8f53a" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#ffffff" />
        
        <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        <IntroAnimation />
        <DataCore />
        <FloatingDataNodes />
        <DataStreamLines />
        
        {/* Subtle fog to blend things in the distance */}
        <fog attach="fog" args={['#060606', 15, 35]} />
      </Canvas>
    </div>
  )
}
