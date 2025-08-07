import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Cristal flottant simple
const FloatingCrystal = ({ position, color, scale = 1 }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.2}
        metalness={0.7}
        roughness={0.3}
      />
    </mesh>
  );
};

// Logo UE5 central
const UE5Logo = () => {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.scale.setScalar(hovered ? 1.1 : 1);
    }
  });

  return (
    <group 
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Cube central */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial
          color="#3f51b5"
          emissive="#1a237e"
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Cristaux orbitaux */}
      <FloatingCrystal position={[3, 0, 0]} color="#448aff" scale={0.4} />
      <FloatingCrystal position={[-3, 0, 0]} color="#3f51b5" scale={0.4} />
      <FloatingCrystal position={[0, 3, 0]} color="#1a237e" scale={0.3} />
      <FloatingCrystal position={[0, -3, 0]} color="#448aff" scale={0.3} />
      
      {/* Anneau externe */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4, 0.1, 16, 100]} />
        <meshStandardMaterial
          color="#448aff"
          emissive="#448aff"
          emissiveIntensity={0.2}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
};

// Composant principal simplifié
const ThreeScene = ({ showText = true, interactive = true, className = "" }) => {
  return (
    <div className={`three-scene-container ${className}`} style={{ minHeight: '400px' }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ 
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #283593 100%)',
          borderRadius: '12px'
        }}
      >
        <Suspense fallback={
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color="#448aff" />
          </mesh>
        }>
          {/* Éclairage simple */}
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#448aff" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3f51b5" />

          {/* Étoiles d'arrière-plan */}
          <Stars
            radius={50}
            depth={30}
            count={1000}
            factor={2}
            saturation={0}
          />

          {/* Logo principal */}
          <UE5Logo />

          {/* Texte 3D */}
          {showText && (
            <Text
              position={[0, -4, 0]}
              fontSize={0.6}
              color="#448aff"
              anchorX="center"
              anchorY="middle"
            >
              UE5 SHOWCASE
            </Text>
          )}

          {/* Contrôles */}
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
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ThreeScene;