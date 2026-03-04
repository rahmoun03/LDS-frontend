import { useRef, useMemo, useEffect } from "react"
import { useFrame } from "@react-three/fiber"
import { useTexture, useGLTF } from "@react-three/drei"
import * as THREE from "three"
import gsap from "gsap";

import Title from './Title';
import { mainTimeline } from "@/hooks/animationTimeline";
import { useProgressStore } from "@/hooks/useProgressStore";
import RingCylinder from "./RingCylinder";
import AnimatedCurveLine from "./AnimatedCurveLine";


export default function MovingSphere({...props}) {
	const meshRef = useRef();
	const gltfRef = useRef();
	const tProgress = useRef({ value: 0 });
	const { scene } = useGLTF('/models/done2.glb');
	const originalMaterials = useRef(new Map())
	const { progressLeftRef } = useProgressStore();
	const explosionData = useRef([])
	const cover = useRef();
	const cylinderLength = 0.015;
	const sphereRadius = 0.67;
	const offset = 3.5;

	const tlActive = useRef(true);

	const isDraggable = useRef(false)
	const isDragging = useRef(false)
	const activePointerId = useRef(null)
	
	
	const ringsAndLinesRef = useRef();
	const activeLinesRef = useRef(false);
	// const supernovaLight = useRef()



	const origin = useRef(new THREE.Vector3(0, 30, 0))
	const dragOffset = useRef(new THREE.Vector3())
	const plane = useRef(new THREE.Plane())
	const raycaster = useRef(new THREE.Raycaster())
	const mouse = useRef(new THREE.Vector2())

	const metalMaterial = useMemo( () => {
		return new THREE.MeshPhysicalMaterial({
			transparent: true,
			color: 'white',	
			metalness: 0.1,
			roughness: 0.3,
			opacity: 1
		})},
		[]
	)

	// ✅ Memoize curve so it's not recreated every render
	const curve = useMemo(
		() =>
			new THREE.CatmullRomCurve3([
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 2.0,  0.0),
				new THREE.Vector3(0.0, 3.0,  0.0),
				new THREE.Vector3(0.0, 30.0, 0.0),
			]),
		[]
	)

	const rings = useRef([
		{ dir: [-2.5, -0.5, 0.5], label: "Brazil", offset: 3 },
		{ dir: [-0.4, 0.7, 0.5], label: "Europe", offset: 2 },
		{ dir: [0.2, -1, 1], label: "South Africa", offset: 6 },
		{ dir: [-2.0, 0.5, -0.5], label: "USA", offset: 3 },
		{ dir: [1.0, 0.5, 1], label: "China", offset: 4 },
	]);

	// Direction where you want the cylinder (example: diagonally upward)
	const direction = useMemo(() => new THREE.Vector3(-0.25, 0.15, 0.6).normalize(), [])

	// Position = direction * (sphere radius + half cylinder length + small offset)
	const initialPosition = useMemo(() => 
			direction.clone().multiplyScalar(sphereRadius + cylinderLength / 2 + offset
		), [direction, sphereRadius, cylinderLength, offset])

	const startPosition = useRef(initialPosition.clone())

	const quaternion = useMemo(() => {
		const q = new THREE.Quaternion()
		q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction)
		return q
	}, [direction])



	useEffect(() => {
		if (!scene) return
		// console.log('BALL SCENE : ', scene)

		const center = new THREE.Vector3(0, 0, 0) // scene center
		explosionData.current = []

		scene.traverse((child) => {
			if(child.name === "Icosphere453") 
			{
				
				console.log('child  ', child);
				cover.current = child;
				child.scale.set(1.01, 1.01, 1.01)
			}

			if(child.isMesh) {
			// Store original material(s) ONCE
				if (!originalMaterials.current.has(child.uuid)) {
					originalMaterials.current.set(
						child.uuid,
						Array.isArray(child.material)
						? child.material
						: child.material
					)
				}

				// Apply new material
				child.material = metalMaterial
				child.material.needsUpdate = true
			}

			const origin = child.position.clone()
			// Radial direction (away from center)
			const direction = origin.clone().sub(center).normalize()
			explosionData.current.push({
				mesh: child,
				origin,
				direction,
				random: THREE.MathUtils.randFloat(0.6, 1.2),
			})
		})
	}, [scene, metalMaterial])


	useEffect(() => {
		mainTimeline.to(tProgress.current, {
			value: 1,
			duration: 12,
			ease: "power3.inOut",
		}, "intro");

	}, [])

	useFrame(() => {
		const t = tProgress.current.value;
		
		if (!meshRef.current || t >= 1) return;

		const pos = curve.getPoint(t)
		meshRef.current.position.lerp(pos, 0.1);
		// meshRef.current.position.copy(pos)

	})

	const supernovaMaterial = useMemo(() => {
		return new THREE.ShaderMaterial({
			transparent: true,
			blending: THREE.AdditiveBlending,
			depthWrite: false,
			toneMapped: false,
			uniforms: {
			uProgress: { value: 0 },
			uIntensity: { value: 6 },
			uColor: { value: new THREE.Color("#ffffff") },
			},
			vertexShader: `
			varying vec3 vNormal;
			void main() {
				vNormal = normalize(normalMatrix * normal);
				gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
			}
			`,
			fragmentShader: `
			varying vec3 vNormal;
			uniform float uProgress;
			uniform float uIntensity;
			uniform vec3 uColor;

			void main() {
				float fresnel = pow(1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
				float flash = smoothstep(0.0, 0.15, uProgress)
							* (1.0 - smoothstep(0.15, 0.4, uProgress));

				float energy = (fresnel + flash * 3.0) * uIntensity;
				gl_FragColor = vec4(uColor * energy, energy);
			}
			`
		})
	}, [])

	const flashMaterial = useMemo(() => {
		return new THREE.ShaderMaterial({
			transparent: true,
			depthWrite: false,
			depthTest: false,
			blending: THREE.AdditiveBlending,
			toneMapped: false,
			uniforms: {
				uFlash: { value: 0 },
			},
			vertexShader: `
				void main() {
					gl_Position = vec4(position.xy, 0.0, 1.0);
				}
			`,
			fragmentShader: `
				uniform float uFlash;
				void main() {
					gl_FragColor = vec4(vec3(1.0), uFlash);
				}
			`,
		})
	}, [])

	// explossion implementation
	const getExplosionFactor = () => {
		const t = THREE.MathUtils.clamp(progressLeftRef.current / 100, 0, 1)
		return THREE.MathUtils.smootherstep(t, 0, 1)
	}
	const updateExplosionFromProgress = () => {
		const t = getExplosionFactor()

		// console.log('explossion progress : ', t);
		if(t >= 0.003 && cover.current?.visible){
			cover.current.visible = false
			ringsAndLinesRef.current?.children.forEach((child) => {
				child.visible = false;
			});
		}
		else if(t < 0.003 && cover.current && !tlActive.current)
		{
			cover.current.visible = true;
			ringsAndLinesRef.current?.children.forEach((child) => {
				// console.log('child : ', child);
				child.visible = true;
			});
		}
		

		// control max explosion distance
		const maxStrength = 6.0

		explosionData.current.forEach(({ mesh, origin, direction }) => {
			mesh.position.set(
				origin.x + direction.x * maxStrength * t ,
				origin.y + direction.y * maxStrength * t ,
				origin.z + direction.z * maxStrength * t 
			)
		})
		
	}
	useFrame(() => {
		if (!explosionData.current.length) return

		updateExplosionFromProgress()
	
		const t = THREE.MathUtils.clamp(progressLeftRef.current / 100, 0, 1)
	
		const start = 0.8

		const tRemap = THREE.MathUtils.clamp(
			(t - start) / (1 - start),
			0,
			1
		)

		const eased = THREE.MathUtils.smootherstep(tRemap, 0, 1)



		// use eased everywhere
		supernovaMaterial.uniforms.uProgress.value = eased
		meshRef.current.scale.setScalar(1 + eased * 7)

		// color shift white → blue
		supernovaMaterial.uniforms.uColor.value.lerpColors(
			new THREE.Color("#ffffff"),
			new THREE.Color("#4df3ff"),
			tRemap
		)

		flashMaterial.uniforms.uFlash.value = Math.pow(eased, 3) * 6;
	})



	const restoreOriginalMaterials = () => {
		scene.traverse((child) => {
			if (!child.isMesh) return

			const original = originalMaterials.current.get(child.uuid)
			if (!original) return

			child.material = original;
			child.castShadow = true;
			child.receiveShadow = true;

			child.material.needsUpdate = true;
		})
	}


	useEffect(() => {
		if (!ringsAndLinesRef.current) return;

		const tl = gsap.timeline({
			onStart: () => {
				ringsAndLinesRef.current.visible = true;
			},
			onComplete: () => {
				console.log(']====> Make the lines visible <====[');
				ringsAndLinesRef.current?.children.forEach((child) => {
					child.visible = true;
				});
				tlActive.current = false;
			}
		});

		const globalRing = ringsAndLinesRef.current.getObjectByName("GlobalRing");

		const position = direction.clone().multiplyScalar(sphereRadius + cylinderLength / 2 + offset / 100);

		// Global ring
		tl.to(globalRing.position,{
			x: position.x,
			y: position.y,
			z: position.z,
			duration: 2,
			ease: "power3.out",
		}, 0);

		// Other rings
		rings.current?.forEach((ring) => {
			const ringMesh =
			ringsAndLinesRef.current.getObjectByName(ring.label);

			if (!ringMesh) return;

			const newPos = new THREE.Vector3(...ring.dir)
			.normalize()
			.multiplyScalar(
				sphereRadius +
				cylinderLength / 2 +
				ring.offset / 100
			);

			tl.to(ringMesh.position, {
				x: newPos.x,
				y: newPos.y,
				z: newPos.z,
				duration: 2,
				ease: "power3.out",
			}, 0);
		});

		// 🔥 THIS IS THE KEY LINE
		mainTimeline.add(tl, "RingsTL");

		return () => tl.kill();
	}, []);





	useEffect(() => {
		if (!scene || !gltfRef.current) return;

		const tl = gsap.timeline({
			onStart: () => {
				console.log("Starting pulse effect");
				restoreOriginalMaterials();
			},
			onComplete: () => {
				console.log("Complete pulse effect");
			}
		});


		tl.fromTo(
			gltfRef.current.scale,
			{ x: 1.3, y: 1.3, z: 1.3 },
			{
			x: 1.2,
			y: 1.2,
			z: 1.2,
			duration: 0.25,
			yoyo: true,
			ease: "power2.inOut",
			},
			0
		);

		tl.to(
			gltfRef.current.scale,
			{
			x: 1.5,
			y: 1.5,
			z: 1.5,
			duration: 2.0,
			ease: "power2.inOut"
			},
			">+=0.5"
		);

		// 🔥 THIS IS WHAT YOU WERE MISSING
		mainTimeline.add(tl, "textEnd");

		return () => tl.kill();
	}, [scene]);



	return (
		<group
			ref={meshRef}
			position={[0.0, 2.0, 0.0]}
			{...props}
			// onPointerDown={onPointerDown}
			// onPointerMove={onPointerMove}
			// onPointerUp={onPointerUp}
			// onPointerCancel={onPointerCancel}
			// onPointerLeave={onPointerLeave}
		>
			<mesh scale={1}>
				<sphereGeometry args={[0.1, 64, 64]} />
				<shaderMaterial
					transparent
					blending={THREE.AdditiveBlending}
					depthWrite={false}
					toneMapped={false}
					uniforms={supernovaMaterial.uniforms}
					vertexShader={supernovaMaterial.vertexShader}
					fragmentShader={supernovaMaterial.fragmentShader}
				/>
			</mesh>

			<mesh renderOrder={9999}>
				<planeGeometry args={[2, 2]} />
				<shaderMaterial
					transparent
					depthWrite={false}
					depthTest={false}
					blending={THREE.AdditiveBlending}
					toneMapped={false}
					uniforms={flashMaterial.uniforms}
					vertexShader={flashMaterial.vertexShader}
					fragmentShader={flashMaterial.fragmentShader}
				/>
			</mesh>
			<primitive ref={gltfRef} object={scene} scale={[1.2, 1.2, 1.2]} rotation={[0.2, -1, 0]} castShadow receiveShadow />


			<group visible={false} ref={ringsAndLinesRef}>
				{/* global ring */}
				<group name="GlobalRing" position={startPosition.current} quaternion={quaternion} >
					<mesh castShadow >
						<cylinderGeometry args={[0.04, 0.04, cylinderLength, 32]} />
						<meshPhysicalMaterial
							color="#ff5500"
							metalness={0.4}
							roughness={0.6}
							clearcoat={1}
							clearcoatRoughness={0.1}
						/>
					</mesh>

					<mesh >
						<cylinderGeometry args={[0.025, 0.025, cylinderLength + 0.001, 32]} />
						<meshPhysicalMaterial 
							color="#bfced9"
							metalness={0.4}
							roughness={0.6}
							clearcoat={1}
							clearcoatRoughness={0.1}
						/>
					</mesh>
				</group>

				{/* local rings */}
				{rings.current?.map((ring, i) => (
					<RingCylinder
						key={i}
						direction={ring.dir}
						color1="#d0ad80"
						color2="#bfced9"
						offset={ring.offset}
						label={ring.label}
					/>
				))}

				{rings.current?.map((ring, i) => {
					const end = new THREE.Vector3(...ring.dir).normalize().multiplyScalar(sphereRadius + 0.015 / 2 + ring.offset / 100);
					return (
						<AnimatedCurveLine
							key={i}
							start={direction.clone().multiplyScalar(sphereRadius + cylinderLength / 2 + offset / 100)}
							end={end}
							color="#d0ad80"
							curvature={0.30} // stronger arc
							thickness={0.006} // thicker line
							speed={0.3} // slower reveal
							visible={false}
						/>
					);
				})}
			</group>
			<Title />
		</group>
	)
}
