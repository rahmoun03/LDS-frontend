
import * as THREE from "three";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame, useThree, useLoader } from "@react-three/fiber";
import { useRef, useEffect, useMemo } from "react";
import { SkeletonUtils } from "three-stdlib";
import { useProgressStore } from "@/hooks/useProgressStore";
import { useSound } from "../../contexts/SoundContext";


function CurveLine({ curve }) {
  const points = useMemo(() => curve.getPoints(200), [curve]);
  const geometry = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(points),
    [points]
  );

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="yellow" />
    </line>
  );
}


function CurveDots({ curve }) {
  const points = useMemo(() => curve.getPoints(80), [curve]);

  return (
    <>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshBasicMaterial color="cyan" />
        </mesh>
      ))}
    </>
  );
}

const BEE_FORWARD = new THREE.Vector3(0, 0, 1);


export function Bee({
	curve,
	scale,
	position,
	delay = 0,
	speed = 1,
	// motionFn,
}) {
	console.log("Bee mounted once");

	const { scene, animations} = useGLTF("/models/OpBeeV3.glb");
	const { camera } = useThree();
	const { progressRightRef } = useProgressStore();
	
	const sound = useRef();
	const beeRef = useRef();
	const { volume } = useSound();

	const { actions } = useAnimations(animations, beeRef);
	const clonedScene = useMemo(() => SkeletonUtils.clone(scene), [scene]);
	clonedScene.traverse((child) => {
		if (child.isMesh) {
			child.castShadow = true;
			// child.receiveShadow = true;
		}
	});
	
	//audio
	const beelistener = useMemo(() => new THREE.AudioListener(), []);
	const buffer = useLoader(THREE.AudioLoader, '/sounds/bee-flying.mp3');
	
	

	useEffect(() => {
		if (actions && animations.length > 1) {
			const anim = actions[animations[0].name];
			anim?.reset().fadeIn(0.5).play();
		}
	}, [actions, animations]);

	
	useEffect(() => {
		const audio = new THREE.PositionalAudio(beelistener);
		sound.current = audio;
		audio.setBuffer(buffer);
		audio.setLoop(true);
		audio.setRefDistance(1);
		audio.setVolume(0.0);
		camera.add(beelistener);
		try {
			audio.play();
		} catch (e) {
			console.warn("Audio play blocked until user interaction");
		}

		return () => {
			try {
				audio.stop();
				audio.disconnect();
			} catch {}
			camera.remove(beelistener);
		};
	}, [buffer, camera, beelistener]);


	useFrame((state, delta) => {
		const bee = beeRef.current;
		if (!bee) return;

		// progress with delay & speed
		const rawProgress =	(progressRightRef.current - delay * 100) / 100;
		const t = THREE.MathUtils.clamp(rawProgress * speed, 0, 1);

		// 🟢 Current position
		const currentPos = curve.getPointAt(t);

		// 🟢 Small look-ahead (VERY important)
		const lookAhead = 0.002; // tweak this
		const tNext = Math.min(t + lookAhead, 1);
		const nextPos = curve.getPointAt(tNext);

		// 🟢 Move
		bee.position.lerp(currentPos, 0.25);

		// 🟡 Direction from motion (velocity)
		const direction = nextPos.clone().sub(currentPos).normalize();

		// 🟠 Rotate to face direction
		const targetQuat = new THREE.Quaternion();
		targetQuat.setFromUnitVectors(
			new THREE.Vector3(0, 0, 1), // model forward reference (can be ANY stable axis)
			direction
		);

		// 🧠 Smooth rotation
		bee.quaternion.slerp(targetQuat, 0.28);
		
		
		// Banking into turns
		const turnStrength = direction.clone().cross(new THREE.Vector3(0,1,0)).length();
		bee.rotateZ(turnStrength * 0.5);
		
		// subtle floating
		bee.position.y += Math.sin(state.clock.elapsedTime * 4 + delay * 10) * 0.005;

		if (t > 0.9) {
			bee.rotation.x += Math.sin(state.clock.elapsedTime * 20) * 0.02;
		}
		// visibility + sound
		bee.visible = t > 0.02;
		if (sound.current) {
			sound.current.setVolume(t * volume);
			sound.current.setRefDistance(0.5 + t);
		}
	});


	return (
		<group ref={beeRef} scale={scale} position={position}>
			<primitive object={clonedScene} />
		</group>
	);
}

export default function Bees({ count = 10 }) {
	const SPHERE_CENTER = new THREE.Vector3(0, 29.8, 0);
	const SPHERE_RADIUS = 1.3;
	const SAFE_RADIUS = 1.4;

	// base path: Z only
	const basePoints = useMemo(() => [
		new THREE.Vector3(0, 29.8, -1.5),
		new THREE.Vector3(0, 29.8, -1.4),
		new THREE.Vector3(0, 29.8, -1.3),
		new THREE.Vector3(0, 29.8, -1.2),
		new THREE.Vector3(0, 29.8, -1.1),
		new THREE.Vector3(0, 29.8, -1.0),
		new THREE.Vector3(0, 29.8, -0.9),
		new THREE.Vector3(0, 29.8, -0.8),
		new THREE.Vector3(0, 29.8, -0.7),
		new THREE.Vector3(0, 29.8, -0.6),
		new THREE.Vector3(0, 29.8, -0.5),
		new THREE.Vector3(0, 29.8, -0.4),
		new THREE.Vector3(0, 29.8, -0.3),
		new THREE.Vector3(0, 29.8, -0.2),
		new THREE.Vector3(0, 29.8, -0.1),
		new THREE.Vector3(0, 29.8, -0.0),
		new THREE.Vector3(0, 29.8,  0.1),
		new THREE.Vector3(0, 29.8,  0.2),
		new THREE.Vector3(0, 29.8,  0.3),
		new THREE.Vector3(0, 29.8,  0.4),
		new THREE.Vector3(0, 29.8,  0.5),
		new THREE.Vector3(0, 29.8,  0.6),
		new THREE.Vector3(0, 29.8,  0.7),
		new THREE.Vector3(0, 29.8,  0.8),
		new THREE.Vector3(0, 29.8,  0.9),
		new THREE.Vector3(0, 29.8,  1.0),
		new THREE.Vector3(0, 29.8,  1.1),
		new THREE.Vector3(0, 29.8,  1.2),
		new THREE.Vector3(0, 29.8,  1.3),
		new THREE.Vector3(0, 29.8,  1.4),
		new THREE.Vector3(0, 29.8,  1.5),
		new THREE.Vector3(0, 29.8,  2.0),
		new THREE.Vector3(0, 29.8,  3.5),
		// new THREE.Vector3(0, 29.8,  5.5),
	], []);


	const specialCurve = useMemo(() => {
		return new THREE.CatmullRomCurve3(
			[
				// launch
				new THREE.Vector3( 0.0, 29.8, -1.6),

				// sudden climb + side check
				new THREE.Vector3( 0.4, 31.2, -1.0),
				new THREE.Vector3(-0.6, 31.0, -0.5),
				new THREE.Vector3(-1.2, 30.0,  0.0),

				// dive & cross
				new THREE.Vector3(-0.6, 28.5,  0.1),
				new THREE.Vector3( 0.5, 29.0,  0.2),

				// hesitation loop
				new THREE.Vector3( 0.0, 29.5,  -1.3),
				new THREE.Vector3( 0.6, 31.5,  -1.0),

				// aggressive scan
				new THREE.Vector3( 1.2, 30.2,  0.4),
				new THREE.Vector3( 1.8, 31.0,  0.5),
				new THREE.Vector3(-0.5, 31.8,  1.0),
				new THREE.Vector3(-0.3, 32.0,  1.8),
				
				// tightening back to center
				new THREE.Vector3(-0.0, 29.9,  2.4),
				new THREE.Vector3( 0.0, 29.8,  2.4),

				// wide scouting sweep
				new THREE.Vector3( 0.0, 29.7,  2.5),
				new THREE.Vector3( 0.0, 29.7,  2.5),

				// decision made → forward commit
				new THREE.Vector3( 0.0, 29.6,  2.5),
				new THREE.Vector3( 0.0, 29.4,  2.5),
				new THREE.Vector3( 0.0, 29.3,  2.5),
				new THREE.Vector3( 0.0, 29.2,  2.5),
				new THREE.Vector3( 0.0, 29.1,  2.5),
				new THREE.Vector3( 0.0, 29.0,  2.5),
				new THREE.Vector3( 0.0, 28.9,  2.5),
				new THREE.Vector3( 0.0, 28.8,  2.5),
				new THREE.Vector3( 0.0, 28.7,  2.5),
				new THREE.Vector3( 0.0, 28.6,  2.5),
				new THREE.Vector3( 0.0, 28.5,  2.5),
			],
			false,          // open curve
			"catmullrom",
			0.6             // tension → higher = sharper turns
		);
	}, []);


	const beeConfigs = useMemo(() => {
		return Array.from({ length: count }, () => ({
			delay: Math.random() * 0.2, // start delay (seconds)
			speed: 0.8 + Math.random() * 0.8, // movement speed
			offset: new THREE.Vector2(
				THREE.MathUtils.randFloat(-1, 1),
				THREE.MathUtils.randFloat(-1, 1)
			),
		}));
	}, [count]);


	const curves = useMemo(() => {
		return Array.from({ length: count }, (_, i) => {
			const angle = (i / count) * Math.PI * 2;
			const dir = new THREE.Vector2(Math.cos(angle), Math.sin(angle)).normalize();

			const { offset } = beeConfigs[i];
			// console.log("Bee delay", beeConfigs[i].delay);
			// console.log("Bee speed", beeConfigs[i].speed);
			console.table("bee Config : ",beeConfigs);

			const points = basePoints.map((p) => {
				const zDist = Math.abs(p.z - SPHERE_CENTER.z);

				const influence = THREE.MathUtils.clamp(
					1 - zDist / SPHERE_RADIUS,
					0,
					1
				);

				// smooth curve effect
				const smooth = influence;

				const x = SPHERE_CENTER.x + dir.x * SAFE_RADIUS * smooth + offset.x ;
				const y = SPHERE_CENTER.y + dir.y * SAFE_RADIUS * smooth + offset.y ;
 
				return new THREE.Vector3(x, y, p.z);
			});

			return new THREE.CatmullRomCurve3(points);
		});
	}, [basePoints, count, beeConfigs]);


	return (
		<>
			{/* SWARM */}
			{curves.map((curve, i) => (
				<Bee
					key={i}
					curve={curve}
					delay={beeConfigs[i].delay}
					speed={beeConfigs[i].speed}
					scale={[0.02, 0.02, 0.02]}
					position={[0, 29.8, -2]}
				/>
			))}
			{/* SPECIAL BEE */}
			<Bee
				curve={specialCurve}
				// motionFn={specialBeeMotion}
				delay={0.05}
				speed={1}
				scale={[0.025, 0.025, 0.025]}
				position={[0, 29.8, -3]}
			/>
			{/* <CurveLine curve={specialCurve} /> */}
			{/* <CurveDots curve={specialCurve} /> */}
		</>
	);
}