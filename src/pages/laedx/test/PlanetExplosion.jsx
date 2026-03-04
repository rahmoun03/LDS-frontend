import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function PlanetExplosion({ exploded }) {
  const particlesRef = useRef();
  const timeRef = useRef(0);
  
  const particleCount = 10000;
  
  const { positions, velocities, colors, sizes } = useMemo(() => {
	const pos = new Float32Array(particleCount * 3);
	const vel = new Float32Array(particleCount * 3);
	const col = new Float32Array(particleCount * 3);
	const siz = new Float32Array(particleCount);
	
	for (let i = 0; i < particleCount; i++) {
	  const i3 = i * 3;
	  
	  // Start particles on sphere surface
	  const theta = Math.random() * Math.PI * 2;
	  const phi = Math.acos(2 * Math.random() - 1);
	  const radius = 1 + Math.random() * 0.2;
	  
	  pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
	  pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
	  pos[i3 + 2] = radius * Math.cos(phi);
	  
	  // Velocity radiating outward with variation
	  const speed = 0.5 + Math.random() * 1.5;
	  const direction = new THREE.Vector3(pos[i3], pos[i3 + 1], pos[i3 + 2]).normalize();
	  
	  vel[i3] = direction.x * speed;
	  vel[i3 + 1] = direction.y * speed;
	  vel[i3 + 2] = direction.z * speed;
	  
	  // Vibrant powder colors - orange, red, yellow, pink
	  const colorChoice = Math.random();
	  if (colorChoice < 0.25) {
		col[i3] = 1.0; col[i3 + 1] = 0.3; col[i3 + 2] = 0.1; // Orange
	  } else if (colorChoice < 0.5) {
		col[i3] = 1.0; col[i3 + 1] = 0.1; col[i3 + 2] = 0.1; // Red
	  } else if (colorChoice < 0.75) {
		col[i3] = 1.0; col[i3 + 1] = 0.9; col[i3 + 2] = 0.2; // Yellow
	  } else {
		col[i3] = 1.0; col[i3 + 1] = 0.4; col[i3 + 2] = 0.7; // Pink
	  }
	  
	  siz[i] = 0.05 + Math.random() * 0.1;
	}
	
	return { positions: pos, velocities: vel, colors: col, sizes: siz };
  }, []);
  
  useFrame((state, delta) => {
	if (!exploded || !particlesRef.current) return;
	
	timeRef.current += delta;
	const posArray = particlesRef.current.geometry.attributes.position.array;
	const sizeArray = particlesRef.current.geometry.attributes.size.array;
	
	for (let i = 0; i < particleCount; i++) {
	  const i3 = i * 3;
	  
	  // Update positions
	  posArray[i3] += velocities[i3] * delta;
	  posArray[i3 + 1] += velocities[i3 + 1] * delta;
	  posArray[i3 + 2] += velocities[i3 + 2] * delta;
	  
	  // Apply gravity
	  velocities[i3 + 1] -= 0.3 * delta;
	  
	  // Apply drag
	  velocities[i3] *= 0.99;
	  velocities[i3 + 1] *= 0.99;
	  velocities[i3 + 2] *= 0.99;
	  
	  // Fade out particles over time
	  const fadeStart = 2.0;
	  if (timeRef.current > fadeStart) {
		const fadeProgress = (timeRef.current - fadeStart) / 2.0;
		sizeArray[i] = sizes[i] * Math.max(0, 1 - fadeProgress);
	  }
	}
	
	particlesRef.current.geometry.attributes.position.needsUpdate = true;
	particlesRef.current.geometry.attributes.size.needsUpdate = true;
  });
  
  return (
	<points ref={particlesRef}>
	  <bufferGeometry>
		<bufferAttribute
		  attach="attributes-position"
		  count={particleCount}
		  array={positions}
		  itemSize={3}
		/>
		<bufferAttribute
		  attach="attributes-color"
		  count={particleCount}
		  array={colors}
		  itemSize={3}
		/>
		<bufferAttribute
		  attach="attributes-size"
		  count={particleCount}
		  array={sizes}
		  itemSize={1}
		/>
	  </bufferGeometry>
	  <pointsMaterial
		size={0.4}
		vertexColors
		sizeAttenuation
		transparent
		opacity={0.8}
		blending={THREE.AdditiveBlending}
		depthWrite={false}
	  />
	</points>
  );
}

function Planet({ visible }) {
  return visible ? (
	<mesh>
	  <sphereGeometry args={[1, 32, 32]} />
	  <meshStandardMaterial
		color="#ff6b35"
		emissive="#ff4500"
		emissiveIntensity={0.3}
		roughness={0.8}
	  />
	</mesh>
  ) : null;
}

export default function PlanetExplosionTest() {
  const [exploded, setExploded] = useState(false);
  
  const handleExplode = () => {
	setExploded(true);
  };
  
  const handleReset = () => {
	setExploded(false);
  };
  
  return (
	<div style={{ width: '100%', height: '100vh', background: '#0a0a1a' }}>
	  <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
		<color attach="background" args={['#0a0a1a']} />
		<ambientLight intensity={0.3} />
		<pointLight position={[10, 10, 10]} intensity={1} />
		<pointLight position={[-10, -10, -10]} intensity={0.5} color="#4444ff" />
		
		<Planet visible={!exploded} />
		{exploded && <PlanetExplosion exploded={exploded} />}
		
		<OrbitControls enableDamping dampingFactor={0.05} />
	  </Canvas>
	  
	  <div style={{
		position: 'absolute',
		top: '20px',
		left: '50%',
		transform: 'translateX(-50%)',
		display: 'flex',
		gap: '10px'
	  }}>
		<button
		  onClick={handleExplode}
		  disabled={exploded}
		  style={{
			padding: '12px 24px',
			fontSize: '16px',
			background: exploded ? '#555' : '#ff4500',
			color: 'white',
			border: 'none',
			borderRadius: '8px',
			cursor: exploded ? 'not-allowed' : 'pointer',
			fontWeight: 'bold',
			boxShadow: '0 4px 12px rgba(255, 69, 0, 0.3)'
		  }}
		>
		  Explode Planet
		</button>
		
		<button
		  onClick={handleReset}
		  style={{
			padding: '12px 24px',
			fontSize: '16px',
			background: '#2563eb',
			color: 'white',
			border: 'none',
			borderRadius: '8px',
			cursor: 'pointer',
			fontWeight: 'bold',
			boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
		  }}
		>
		  Reset
		</button>
	  </div>
	  
	  <div style={{
		position: 'absolute',
		bottom: '20px',
		left: '20px',
		color: 'white',
		fontSize: '14px',
		opacity: 0.7
	  }}>
		Drag to rotate • Scroll to zoom
	  </div>
	</div>
  );
}