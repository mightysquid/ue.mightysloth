import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, PerspectiveCamera, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Composant de cristaux en rotation
const FloatingCrystal = ({ position, color, scale = 1, rotationSpeed = 1 }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * rotationSpeed;
      meshRef.current.rotation.y += 0.01 * rotationSpeed;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
};

// Particules flottantes
const FloatingParticles = () => {
  const particlesRef = useRef();
  const count = 100;
  
  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 20; // x
      pos[i + 1] = (Math.random() - 0.5) * 20; // y
      pos[i + 2] = (Math.random() - 0.5) * 20; // z
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.001;
      const positions = particlesRef.current.geometry.attributes.position.array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] += Math.sin(state.clock.elapsedTime + positions[i] * 0.01) * 0.002;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#448aff"
        size={0.1}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Forme centrale UE5
const UE5Logo = ({ hovered, setHovered }) => {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.scale.setScalar(hovered ? 1.2 : 1);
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
          emissiveIntensity={0.4}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      {/* Sphères orbitales */}
      <FloatingCrystal position={[4, 0, 0]} color="#448aff" scale={0.5} rotationSpeed={2} />
      <FloatingCrystal position={[-4, 0, 0]} color="#3f51b5" scale={0.6} rotationSpeed={1.5} />
      <FloatingCrystal position={[0, 4, 0]} color="#1a237e" scale={0.4} rotationSpeed={2.5} />
      <FloatingCrystal position={[0, -4, 0]} color="#448aff" scale={0.5} rotationSpeed={1.8} />
      
      {/* Anneaux */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[6, 0.2, 16, 100]} />
        <meshStandardMaterial
          color="#448aff"
          emissive="#448aff"
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
        />
      </mesh>
      
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[5, 0.15, 16, 100]} />
        <meshStandardMaterial
          color="#3f51b5"
          emissive="#3f51b5"
          emissiveIntensity={0.3}
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
};

// Composant principal
const ThreeScene = ({ showText = true, interactive = true, className = "" }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className={`three-scene-container ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        style={{ 
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #283593 100%)',
          borderRadius: '12px'
        }}
      >
        <Suspense fallback={null}>
          {/* Éclairage */}
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#448aff" />
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#3f51b5" />
          <directionalLight
            position={[0, 10, 5]}
            intensity={0.8}
            color="#ffffff"
            castShadow
          />

          {/* Étoiles d'arrière-plan */}
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade={true}
            speed={1}
          />

          {/* Contenu 3D principal */}
          <UE5Logo hovered={hovered} setHovered={setHovered} />
          
          {/* Particules flottantes */}
          <FloatingParticles />

          {/* Texte 3D */}
          {showText && (
            <Text
              position={[0, -5, 0]}
              fontSize={0.8}
              color="#448aff"
              anchorX="center"
              anchorY="middle"
              font="/fonts/inter-bold.woff"
              maxWidth={10}
              textAlign="center"
            >
              UE5 SHOWCASE{'\n'}
              <Text
                fontSize={0.4}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
              >
                MIGHTY SLOTH
              </Text>
            </Text>
          )}

          {/* Contrôles */}
          {interactive && (
            <OrbitControls
              enablePan={false}
              enableZoom={true}
              enableRotate={true}
              minDistance={8}
              maxDistance={20}
              autoRotate={true}
              autoRotateSpeed={0.8}
              dampingFactor={0.05}
              enableDamping={true}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ThreeScene;