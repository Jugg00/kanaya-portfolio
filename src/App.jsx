import { Canvas } from '@react-three/fiber'
import { PointerLockControls, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function Building({ position, color, label }) {
  return (
    <>
      <mesh position={position}>
        <boxGeometry args={[2, 4, 2]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5}/>
      </mesh>

      <Text
        position={[position[0], position[1] + 3, position[2]]}
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </>
  )
}

function Ground() {
  return (
    <>
      {/* Main Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#111" />
      </mesh>

      {/* Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[8, 100]} />
        <meshStandardMaterial color="#222" />
      </mesh>
    </>
  )
}

function Player() {
  const playerRef = useRef()

  useFrame((state, delta) => {
    const speed = 3 * delta

    if (window.keys['w']) {
      playerRef.current.position.z -= speed
    }

    if (window.keys['s']) {
      playerRef.current.position.z += speed
    }

    if (window.keys['a']) {
      playerRef.current.position.x -= speed
    }

    if (window.keys['d']) {
      playerRef.current.position.x += speed
    }

    state.camera.position.copy(playerRef.current.position)
  })

  return <mesh ref={playerRef} position={[0, 2, 15]} />
}

window.keys = {}

window.addEventListener('keydown', (e) => {
  window.keys[e.key.toLowerCase()] = true
})

window.addEventListener('keyup', (e) => {
  window.keys[e.key.toLowerCase()] = false
})

export default function App() {
  return (
    <Canvas
      camera={{ position: [0, 2, 15], fov: 75 }}
      style={{ width: '100vw', height: '100vh' }}
    >
      {/* Background */}
      <color attach="background" args={['#050816']} />
      <fog attach="fog" args={['#050816', 10, 40]} />

      {/* Lighting */}
      <ambientLight intensity={0.25} />

      <directionalLight
        position={[10, 15, 10]}
        intensity={1.5}
        color="#8ec5ff"
      />

      <pointLight
        position={[0, 6, 0]}
        intensity={20}
        color="hotpink"
      />

      {/* Ground */}
      <Ground />

      {/* Buildings */}
      <Building position={[8, 2, 0]} color="hotpink" label="About Me"/>
      <Building position={[-8, 2, 0]} color="cyan" label="Projects" />
      <Building position={[8, 2, -12]} color="orange" label="Experience" />
      <Building position={[-8, 2, -12]} color="purple" />

      {/* Player */}
      <Player />

      {/* Camera Controls */}
     <PointerLockControls
       enablePan={false}
       maxPolarAngle={Math.PI / 2.2}
       minDistance={5}
       maxDistance={15}
    />
    </Canvas>
  )
}