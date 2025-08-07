import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Environment, Text, Box, Sphere, Torus } from '@react-three/drei';
import * as THREE from 'three';

// Animated 3D Logo Component
const AnimatedLogo = () => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.scale.setScalar(hovered ? 1.2 : 1);
    }
  });

  return (
    <group
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Main Logo Geometry */}
      <Box args={[2, 2, 2]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#448aff"
          emissive="#1a237e"
          emissiveIntensity={0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </Box>
      
      {/* Orbiting Elements */}
      <Sphere args={[0.3, 16, 16]} position={[3, 0, 0]}>
        <meshStandardMaterial
          color="#3f51b5"
          emissive="#283593"
          emissiveIntensity={0.3}
        />
      </Sphere>
      
      <Torus args={[0.5, 0.2, 16, 32]} position={[-3, 1, 0]} rotation={[0, 0, Math.PI / 4]}>
        <meshStandardMaterial
          color="#448aff"
          emissive="#1a237e"
          emissiveIntensity={0.2}
        />
      </Torus>

      {/* Text */}
      <Text
        position={[0, -3, 0]}
        fontSize={0.8}
        color="#448aff"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.googleapis.com/css2?family=Inter:wght@700&display=swap"
      >
        UE5 SHOWCASE
      </Text>
    </group>
  );
};

// Particle System Component
const Particles = () => {
  const particlesRef = useRef();
  const particleCount = 100;

  const particles = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 20; // x
    positions[i + 1] = (Math.random() - 0.5) * 20; // y
    positions[i + 2] = (Math.random() - 0.5) * 20; // z
  }

  particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.001;
      
      const positions = particlesRef.current.geometry.attributes.position.array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] += Math.sin(state.clock.elapsedTime + i) * 0.001;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry {...particles} />
      <pointsMaterial
        color="#448aff"
        size={0.1}
        transparent
        opacity={0.6}
      />
    </points>
  );
};

const ThreeScene = ({ showText = true, interactive = true }) => {
  return (
    <div className="three-scene-container">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#448aff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3f51b5" />
        <directionalLight
          position={[0, 10, 5]}
          intensity={0.5}
          color="#ffffff"
          castShadow
        />

        {/* Environment */}
        <Environment preset="night" />

        {/* 3D Content */}
        <AnimatedLogo />
        <Particles />

        {/* Controls */}
        {interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={15}
            autoRotate={true}
            autoRotateSpeed={0.5}
          />
        )}
      </Canvas>
    </div>
  );
};

export default ThreeScene;