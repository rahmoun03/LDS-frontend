import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass';
import * as TWEEN from '@tweenjs/tween.js';
import LDSLOGO from '../assets/lds.png';
import Planet1Texture from '../assets/Logo/NoveXperince.png';
import Planet2Texture from '../assets/Logo/hive.png';

// Constants
const STAR_COUNT = 10000;
const STAR_BOUNDS = 1500;
const SPRITE_SIZE = 120;
const ORBIT_PARTICLE_COUNT = 60;
const NEBULA_SCALE = 1000;

const PlanetScene = () => {
  const mountRef = useRef(null);
  const sceneRef = useRef(new THREE.Scene());
  const rendererRef = useRef(null);
  const composerRef = useRef(null);
  const animationFrameId = useRef(null);

  // Configure textures
  const configureTexture = (texture, renderer) => {
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = true;
    texture.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
    texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  };

  // Load textures
  const loadTexture = (loader, path, renderer) => new Promise((resolve) => {
    loader.load(path, (texture) => resolve(configureTexture(texture, renderer)));
  });

  // Create sprite material
  const createSpriteMaterial = (texture, size) => new THREE.PointsMaterial({
    map: texture,
    size,
    sizeAttenuation: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true,
    opacity: 0.9,
  });

  // Create sprite
  const createSprite = (position, texture, size, name) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    const sprite = new THREE.Points(geometry, createSpriteMaterial(texture, size));
    sprite.userData = { name, baseRotation: 0, baseScale: 1 };
    return sprite;
  };

  // Create orbiting particles
  const createOrbitingParticles = (center, radius, texture) => {
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    const velocities = [];
    for (let i = 0; i < ORBIT_PARTICLE_COUNT; i++) {
      const theta = (i / ORBIT_PARTICLE_COUNT) * Math.PI * 2;
      const x = center[0] + radius * Math.cos(theta);
      const y = center[1] + radius * Math.sin(theta);
      const z = center[2] + (Math.random() - 0.5) * 5;
      positions.push(x, y, z);
      velocities.push(Math.random() * 0.02 - 0.01);
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      map: texture,
      size: 5,
      sizeAttenuation: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.6,
      depthWrite: false,
    });
    const particles = new THREE.Points(geometry, material);
    particles.userData = { velocities, radius };
    return particles;
  };

  // Create nebula background
  const createNebula = (texture) => {
    const geometry = new THREE.SphereGeometry(NEBULA_SCALE, 32, 32);
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.3,
    });
    return new THREE.Mesh(geometry, material);
  };

  // Initialize scene objects
  const createSceneObjects = (scene, renderer, circleTexture, logoTexture, image1Texture, image2Texture) => {
    scene.add(new THREE.AmbientLight(0x606060, 1.0));
    const pointLight = new THREE.PointLight(0xffffff, 1.5, 500);
    pointLight.position.set(50, 50, 200);
    scene.add(pointLight);

    // Nebula background
    const nebulaTexture = new THREE.TextureLoader().load(
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/sprites/glow.png'
    );
    configureTexture(nebulaTexture, renderer);
    scene.add(createNebula(nebulaTexture));

    // Logos
    const logoSprite = createSprite([0, 10, 10], logoTexture, SPRITE_SIZE * 1.5, 'LDS Logo');
    const image1Sprite = createSprite([-150, -10, 0], image1Texture, SPRITE_SIZE, 'NoveXperince Image');
    const image2Sprite = createSprite([150, -10, 0], image2Texture, SPRITE_SIZE, 'Hive Image');
    scene.add(logoSprite, image1Sprite, image2Sprite);

    // Orbiting particles
    const logoOrbit = createOrbitingParticles([0, 10, 10], 50, circleTexture);
    const image1Orbit = createOrbitingParticles([-150, -10, 0], 40, circleTexture);
    const image2Orbit = createOrbitingParticles([150, -10, 0], 40, circleTexture);
    scene.add(logoOrbit, image1Orbit, image2Orbit);

    // Stars
    const starsGeometry = new THREE.BufferGeometry();
    const starVertices = [];
    const starVelocities = [];
    const starBrightnesses = [];
    const starColors = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = STAR_BOUNDS * Math.cbrt(Math.random());
      starVertices.push(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi));
      starVelocities.push(...[Math.random() * 0.02 - 0.01, Math.random() * 0.02 - 0.01, Math.random() * 0.02 - 0.01]);
      starBrightnesses.push(Math.random() * 0.5 + 0.5);
      starColors.push(Math.random() * 0.3 + 0.7, Math.random() * 0.2 + 0.8, Math.random() * 0.1 + 0.9);
    }
    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    starsGeometry.setAttribute('brightness', new THREE.Float32BufferAttribute(starBrightnesses, 1));
    starsGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starColors, 3));
    const stars = new THREE.Points(starsGeometry, new THREE.PointsMaterial({
      size: 1 + Math.random() * 2.5,
      sizeAttenuation: true,
      map: circleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.8,
      vertexColors: true,
      depthWrite: false,
    }));
    scene.add(stars);

    return { logoSprite, image1Sprite, image2Sprite, logoOrbit, image1Orbit, image2Orbit, stars, starsGeometry, starVelocities };
  };

  useEffect(() => {
    const scene = sceneRef.current;
    scene.background = new THREE.Color(0x0a0a1e); // Deep cosmic blue
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 3000);
    camera.position.set(0, 0, 300);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, precision: 'highp' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Post-processing
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.8, 0.5, 0.7));
    composerRef.current = composer;

    // Load textures
    const textureLoader = new THREE.TextureLoader();
    Promise.all([
      loadTexture(textureLoader, 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/sprites/circle.png', renderer),
      loadTexture(textureLoader, LDSLOGO, renderer),
      loadTexture(textureLoader, Planet1Texture, renderer),
      loadTexture(textureLoader, Planet2Texture, renderer),
    ]).then(([circleTexture, logoTexture, image1Texture, image2Texture]) => {
      const objects = createSceneObjects(scene, renderer, circleTexture, logoTexture, image1Texture, image2Texture);
      const raycaster = new THREE.Raycaster();
      raycaster.params.Points.threshold = SPRITE_SIZE * 0.8;
      const mouse = new THREE.Vector2();
      let hoveredObject = null;
      const tweenGroup = new TWEEN.Group();

      const animateSprite = (sprite, scale, opacity, rotation, duration) => {
        new TWEEN.Tween(sprite.scale, tweenGroup)
          .to({ x: scale, y: scale, z: scale }, duration)
          .easing(TWEEN.Easing.Elastic.Out)
          .start();
        new TWEEN.Tween(sprite.material, tweenGroup)
          .to({ opacity }, duration)
          .easing(TWEEN.Easing.Quadratic.Out)
          .start();
        new TWEEN.Tween({ rotation: sprite.rotation.z }, tweenGroup)
          .to({ rotation }, duration)
          .easing(TWEEN.Easing.Quadratic.Out)
          .onUpdate(({ rotation }) => { sprite.rotation.z = rotation; })
          .start();
      };

      const onMouseMove = (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects([objects.logoSprite, objects.image1Sprite, objects.image2Sprite], true);
        if (intersects.length > 0) {
          const intersected = intersects[0].object;
          if (hoveredObject !== intersected) {
            if (hoveredObject) animateSprite(hoveredObject, hoveredObject.userData.baseScale, 0.9, hoveredObject.userData.baseRotation, 300);
            hoveredObject = intersected;
            animateSprite(hoveredObject, hoveredObject.userData.baseScale * 1.3, 1.0, hoveredObject.userData.baseRotation + Math.PI / 6, 300);
          }
        } else if (hoveredObject) {
          animateSprite(hoveredObject, hoveredObject.userData.baseScale, 0.9, hoveredObject.userData.baseRotation, 300);
          hoveredObject = null;
        }
      };

      const onClick = (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects([objects.logoSprite, objects.image1Sprite, objects.image2Sprite], true);
        if (intersects.length > 0) {
          const clicked = intersects[0].object;
          new TWEEN.Tween(clicked.scale, tweenGroup)
            .to({ x: clicked.userData.baseScale * 1.8, y: clicked.userData.baseScale * 1.8, z: clicked.userData.baseScale * 1.8 }, 150)
            .easing(TWEEN.Easing.Quadratic.Out)
            .yoyo(true)
            .repeat(1)
            .start();
          new TWEEN.Tween(clicked.material, tweenGroup)
            .to({ opacity: 1.0 }, 150)
            .yoyo(true)
            .repeat(1)
            .start();
        }
      };

      const handleResize = () => {
        clearTimeout(window.resizeTimeout);
        window.resizeTimeout = setTimeout(() => {
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
          composer.setSize(window.innerWidth, window.innerHeight);
        }, 100);
      };

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('click', onClick);
      window.addEventListener('resize', handleResize);

      let time = 0;
      const animate = () => {
        animationFrameId.current = requestAnimationFrame(animate);
        const positions = objects.starsGeometry.getAttribute('position');
        const brightnesses = objects.starsGeometry.getAttribute('brightness');
        for (let i = 0, i3 = 0; i < positions.count; i++, i3 += 3) {
          positions.array[i3] += objects.starVelocities[i3];
          positions.array[i3 + 1] += objects.starVelocities[i3 + 1];
          positions.array[i3 + 2] += objects.starVelocities[i3 + 2];
          if (positions.array[i3] > STAR_BOUNDS) positions.array[i3] -= STAR_BOUNDS * 2;
          if (positions.array[i3] < -STAR_BOUNDS) positions.array[i3] += STAR_BOUNDS * 2;
          if (positions.array[i3 + 1] > STAR_BOUNDS) positions.array[i3 + 1] -= STAR_BOUNDS * 2;
          if (positions.array[i3 + 1] < -STAR_BOUNDS) positions.array[i3 + 1] += STAR_BOUNDS * 2;
          if (positions.array[i3 + 2] > STAR_BOUNDS) positions.array[i3 + 2] -= STAR_BOUNDS * 2;
          if (positions.array[i3 + 2] < -STAR_BOUNDS) positions.array[i3 + 2] += STAR_BOUNDS * 2;
          brightnesses.array[i] = 0.5 + Math.sin(time * 0.5 + i * 0.1) * 0.4;
        }
        positions.needsUpdate = true;
        brightnesses.needsUpdate = true;

        // Update orbiting particles
        [objects.logoOrbit, objects.image1Orbit, objects.image2Orbit].forEach((orbit) => {
          const positions = orbit.geometry.getAttribute('position');
          for (let i = 0, i3 = 0; i < ORBIT_PARTICLE_COUNT; i++, i3 += 3) {
            const theta = (i / ORBIT_PARTICLE_COUNT) * Math.PI * 2 + time * orbit.userData.velocities[i];
            const center = orbit.position || [0, 0, 0];
            positions.array[i3] = center[0] + orbit.userData.radius * Math.cos(theta);
            positions.array[i3 + 1] = center[1] + orbit.userData.radius * Math.sin(theta);
          }
          positions.needsUpdate = true;
        });

        time += 0.015;
        tweenGroup.update();
        composer.render();
      };
      animate();

      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('click', onClick);
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId.current);
        if (mountRef.current && renderer.domElement) mountRef.current.removeChild(renderer.domElement);
        renderer.dispose();
        composer.dispose();
        [objects.logoSprite, objects.image1Sprite, objects.image2Sprite, objects.logoOrbit, objects.image1Orbit, objects.image2Orbit, objects.stars].forEach(obj => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) obj.material.dispose();
        });
      };
    });

    return () => {
      if (mountRef.current && rendererRef.current?.domElement) mountRef.current.removeChild(rendererRef.current.domElement);
    };
  }, []);

  return <div ref={mountRef} className="w-screen h-screen bg-black" />;
};

export default PlanetScene;