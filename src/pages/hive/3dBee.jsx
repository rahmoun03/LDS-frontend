import { Canvas, useFrame } from "@react-three/fiber";
import { Clone, useGLTF, useAnimations } from "@react-three/drei";
import { Suspense, useRef, useEffect, useMemo } from "react";
import * as THREE from "three";

export function Bee({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = 0.02,
    opacity = 1,
    animationSpeed = 1.5
}) {
    const { scene, animations } = useGLTF("/models/OpBeeV3.glb");
    const clone = useMemo(() => scene.clone(), [scene]);
    const beeRef = useRef(null);
    const { actions } = useAnimations(animations, beeRef);
    const materials = useRef([]);

    // Initialize materials for opacity support
    useEffect(() => {
        if (beeRef.current) {
            materials.current = [];
            beeRef.current.traverse((child) => {
                if (child.material) {
                    child.material.transparent = true;
                    materials.current.push(child.material);
                }
            });
        }
    }, []);

    // Handle Opacity and Hovering (Bobbing)
    useFrame((state) => {
        const time = state.clock.getElapsedTime();

        if (materials.current.length > 0) {
            materials.current.forEach(mat => mat.opacity = opacity);
        }

        if (beeRef.current) {
            beeRef.current.visible = opacity > 0.01;
            // Bobbing animation relative to the group
            beeRef.current.position.y = Math.sin(time * 3) * 0.1;
        }
    });

    // Play Animation
    useEffect(() => {
        if (actions) {
            const actionKey = Object.keys(actions).find(key =>
                key.toLowerCase().includes('fly') ||
                key.toLowerCase().includes('run') ||
                key.toLowerCase().includes('walk')
            ) || Object.keys(actions)[0];

            if (actionKey) {
                const action = actions[actionKey];
                action.reset().fadeIn(0.5).play();
                action.timeScale = animationSpeed;
            }
        }
    }, [actions, animationSpeed]);

    return (
        <group position={position} rotation={rotation} scale={scale}>
            <primitive
                ref={beeRef}
                object={clone}
            />
        </group>
    );
}

export function FlyingBee({ scrollProgress = 0 }) {
    const { scene, animations } = useGLTF("/models/OpBeeV3.glb");
    const beeRef = useRef(null);
    const { actions } = useAnimations(animations, beeRef);
    const time = useRef(0);

    // 🟡 Create Cinematic Curve
    const curve = useMemo(() => {
        const points = [
            new THREE.Vector3(-20.0, 8, -8),
            new THREE.Vector3(-4.5,  1, -8),
            new THREE.Vector3(-4.0,  0, -8),
            new THREE.Vector3(-2.0, -0, -9),
            new THREE.Vector3(-2.0, -2, -9),
            new THREE.Vector3(-2.5, -3, -1),
            new THREE.Vector3(-2.0, -1, -8),
            new THREE.Vector3(-1.5, -0, -8),
            new THREE.Vector3(-1.0, -2, -5),
            new THREE.Vector3(-0.5,  2, -2),
            new THREE.Vector3( 0.0,  3, -1),
            new THREE.Vector3( 0.0,  1,  0),
            new THREE.Vector3( 1.0,  5, -3),
            new THREE.Vector3( 2.0,  2, -2),
            new THREE.Vector3( 3.0,  1, -1),
            new THREE.Vector3( 4.0,  2,  0),
            new THREE.Vector3( 5.0,  2,  0),
            new THREE.Vector3( 6.0,  3,  0),
            new THREE.Vector3( 7.0,  1,  0),
        ];

        return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.5);
    }, []);

    useEffect(() => {
        if (actions && actions["_bee_hover"]) {
            actions["_bee_hover"].reset().fadeIn(0.5).play();
        }
    }, [actions]);

    useFrame((state, delta) => {
        if (!beeRef.current) return;

        time.current += delta;

        // 🟡 Position from curve
        const position = curve.getPoint(scrollProgress);

        const hoverY = Math.sin(time.current * 6) * 0.15;
        const hoverZ = Math.cos(time.current * 4) * 0.1;
        const tagetPos = new THREE.Vector3(
            position.x,
            position.y + hoverY,
            position.z + hoverZ
        );

        beeRef.current.position.lerp(tagetPos, 0.1);

        // 🟡 Small funny micro tilt
        beeRef.current.rotation.x += Math.sin(time.current * 8) * 0.002;
    });

    return (
        <primitive
            ref={beeRef}
            object={scene}
            scale={0.1}
            rotation={[0, Math.PI / 2, 0]}
        />
    );
}

useGLTF.preload("/models/OpBeeV3.glb");


export default function BeeScene({ scrollProgress = 0 }) {
    return (
        <div className="fixed inset-0 z-[50] pointer-events-none">
            <Canvas camera={{ position: [0, 0, 8], fov: 50 }} style={{ pointerEvents: 'none' }}>
                <ambientLight intensity={1} />
                <directionalLight
                    position={[0, 0, 5]}
                    intensity={10}
                    color="#ffd54f"
                />
                <axesHelper args={[5]} />

                <Suspense fallback={null}>
                    <FlyingBee scrollProgress={scrollProgress} />
                </Suspense>
            </Canvas>
        </div>
    );
}
