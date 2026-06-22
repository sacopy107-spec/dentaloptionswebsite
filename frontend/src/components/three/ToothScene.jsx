import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  Sparkles,
  Html,
  ContactShadows,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import {
  useScrollProgressRef,
  usePhaseIntensitiesRef,
  useViewport,
  lerp,
} from "@/lib/scroll";

// Preload the molar model
useGLTF.preload("/models/molar.glb");

/* ============================================================
 * Molar — loads the user's GLB, normalises to a unit-ish scale,
 * applies a single pearlescent material we can animate.
 * ============================================================ */
function Molar({ enamelMatRef, explodeRef, plaqueRef, isDesktop }) {
  const { scene } = useGLTF("/models/molar.glb");
  const groupRef = useRef();
  const wobbleRef = useRef();

  const normalized = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z);
    // Smaller on mobile so the model doesn't dominate the viewport
    const targetHeight = isDesktop ? 1.5 : 0.9;
    const scale = targetHeight / maxDim;
    clone.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    clone.scale.setScalar(scale);
    return clone;
  }, [scene, isDesktop]);

  // Apply our enamel material to every mesh in the model
  useEffect(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#fbf6ee"),
      roughness: 0.22,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.10,
      ior: 1.5,
      sheen: 1.0,
      sheenColor: new THREE.Color("#f5dac8"),
      sheenRoughness: 0.5,
      transmission: 0.0,
      thickness: 0.6,
      transparent: true,
      opacity: 1,
    });
    enamelMatRef.current = mat;
    normalized.traverse((o) => {
      if (o.isMesh) {
        o.material = mat;
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    return () => mat.dispose();
  }, [normalized, enamelMatRef]);

  useFrame((state) => {
    if (!wobbleRef.current || !groupRef.current) return;
    const e = explodeRef.current;
    // Subtle tilt forward + side, only when exploding
    const tiltX = lerp(0, -0.30, e);
    // Slow continuous rotation ONLY during anatomy/exploded phase, otherwise hold
    const idleY = lerp(0, state.clock.elapsedTime * 0.15, e);
    const tiltY = idleY;
    const yOffset = lerp(0, 0.05, e);
    wobbleRef.current.rotation.x = lerp(wobbleRef.current.rotation.x, tiltX, 0.06);
    wobbleRef.current.rotation.y = lerp(wobbleRef.current.rotation.y, tiltY, 0.06);
    groupRef.current.position.y = lerp(groupRef.current.position.y, yOffset, 0.06);

    // Plaque material tween (handled by parent) -- just expose hook for cracks plane
  });

  return (
    <group ref={groupRef}>
      <group ref={wobbleRef}>
        <primitive object={normalized} />
      </group>
    </group>
  );
}

/* ============================================================
 * Plaque / Crack overlay — small dark patches that fade in/out
 * Positioned to roughly cover the tooth crown surface.
 * ============================================================ */
/* ============================================================
 * Decay particles — small dark motes that swirl AROUND the tooth
 * during the Problem phase (like a halo of decay), counterpart to
 * the healing particles. No floating "plaque blobs" — discoloration
 * is conveyed entirely via the enamel material tint + lighting.
 * ============================================================ */
function PlaqueCracks({ intensityRef }) {
  const ref = useRef();
  const pointsRef = useRef();
  const COUNT = 140;

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const seeds = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 0.85 + Math.random() * 0.6;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.9;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      seeds[i * 3] = Math.random() * 6.28;
      seeds[i * 3 + 1] = 0.3 + Math.random() * 0.5;
      seeds[i * 3 + 2] = 0.55 + Math.random() * 0.8;
    }
    return { positions, seeds };
  }, []);

  useFrame((state) => {
    if (!ref.current || !pointsRef.current) return;
    const I = intensityRef.current;
    ref.current.visible = I > 0.02;
    const t = state.clock.elapsedTime;
    const pos = pointsRef.current.geometry.attributes.position;
    const arr = pos.array;
    for (let i = 0; i < COUNT; i++) {
      const phase = seeds[i * 3];
      const speed = seeds[i * 3 + 1];
      const radius = seeds[i * 3 + 2];
      // slow downward drift, lazy orbit
      const angle = phase + t * speed * 0.2;
      const yDrift = -((t * speed * 0.18) % 1.6) + 0.6;
      arr[i * 3]     = Math.cos(angle) * radius;
      arr[i * 3 + 1] = yDrift + Math.sin(angle * 0.3) * 0.2;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    pos.needsUpdate = true;
    const mat = pointsRef.current.material;
    if (mat) {
      mat.opacity = I * 0.55;
      mat.size = 0.05 + I * 0.03;
    }
  });

  return (
    <group ref={ref}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={COUNT}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#3a2410"
          size={0.06}
          sizeAttenuation
          transparent
          opacity={0}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/* ============================================================
 * Anatomy labels — fade in during anatomy phase
 * ============================================================ */
function AnatomyLabels({ visibilityRef }) {
  const ref = useRef();
  const [opacity, setOpacity] = useState(0);
  useFrame(() => {
    if (!ref.current) return;
    const v = visibilityRef.current;
    ref.current.visible = v > 0.02;
    setOpacity((prev) => (Math.abs(prev - v) > 0.02 ? v : prev));
  });

  const labelStyle = {
    opacity,
    transition: "opacity 220ms linear",
    pointerEvents: "none",
  };

  const labels = [
    { p: [1.7, 1.1, 0], t: "Enamel" },
    { p: [-1.8, 0.4, 0], t: "Cusps" },
    { p: [0.0, -0.1, 1.8], t: "Crown" },
    { p: [1.8, -1.2, 0], t: "Roots" },
  ];

  return (
    <group ref={ref}>
      {labels.map((l, i) => (
        <Html key={i} position={l.p} center style={labelStyle}>
          <div className="font-body text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#2c4c3b] bg-white/90 backdrop-blur-md border border-[#2c4c3b]/15 rounded-full px-3 py-1.5 whitespace-nowrap shadow-[0_8px_24px_rgba(44,76,59,0.12)]">
            <span className="w-1.5 h-1.5 inline-block bg-[#d68c7a] rounded-full mr-2 align-middle" />
            {l.t}
          </div>
        </Html>
      ))}
    </group>
  );
}

/* ============================================================
 * Treatment particles — golden motes that swirl around the
 * tooth and "scrub" the surface during the treatment phase.
 * ============================================================ */
function HealParticles({ intensityRef }) {
  const ref = useRef();
  const pointsRef = useRef();
  const COUNT = 220;

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const seeds = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      // initial position on a sphere around tooth
      const u = Math.random();
      const v = Math.random();
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = 1.6 + Math.random() * 0.8;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.9;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      seeds[i * 3] = Math.random() * 6.28;       // phase
      seeds[i * 3 + 1] = 0.5 + Math.random();    // speed
      seeds[i * 3 + 2] = 0.6 + Math.random() * 0.6; // radius
    }
    return { positions, seeds };
  }, []);

  useFrame((state) => {
    if (!ref.current || !pointsRef.current) return;
    const I = intensityRef.current;
    ref.current.visible = I > 0.01;
    const t = state.clock.elapsedTime;
    const pos = pointsRef.current.geometry.attributes.position;
    const arr = pos.array;
    for (let i = 0; i < COUNT; i++) {
      const phase = seeds[i * 3];
      const speed = seeds[i * 3 + 1];
      const radius = seeds[i * 3 + 2];
      // Swirl orbit + slight inward drift as intensity rises (toward tooth surface)
      const angle = phase + t * speed * 0.6;
      const yOsc = Math.sin(t * speed + phase) * 0.4;
      const r = lerp(radius * 2.4, radius * 1.05, I);
      arr[i * 3]     = Math.cos(angle) * r;
      arr[i * 3 + 1] = yOsc + Math.sin(angle * 0.3) * 0.6;
      arr[i * 3 + 2] = Math.sin(angle) * r;
    }
    pos.needsUpdate = true;

    // Material fades with intensity
    const mat = pointsRef.current.material;
    if (mat) {
      mat.opacity = I * 0.95;
      mat.size = 0.06 + I * 0.04;
    }
  });

  return (
    <group ref={ref}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={COUNT}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ffd9a8"
          size={0.07}
          sizeAttenuation
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      {/* a few brighter big sparkles for highlights */}
      <Sparkles
        count={50}
        scale={[2.4, 2.4, 2.4]}
        size={6}
        speed={0.5}
        color="#fff2cf"
        opacity={0.9}
      />
    </group>
  );
}

/* ============================================================
 * Scene controller — camera, materials, lights driven by scroll
 * ============================================================ */
function SceneController({ scrollRef, phasesRef, isDesktop }) {
  const { camera, scene } = useThree();

  const enamelMatRef = useRef();
  const explodeRef = useRef(0);
  const labelsVisibilityRef = useRef(0);
  const plaqueRef = useRef(0);
  const particleRef = useRef(0);

  const keyLight = useRef();
  const rimLight = useRef();
  const fillLight = useRef();

  const enamelHealthy = useMemo(() => new THREE.Color("#fbf6ee"), []);
  const enamelPlaque = useMemo(() => new THREE.Color("#a07840"), []);
  const enamelBright = useMemo(() => new THREE.Color("#ffffff"), []);

  useFrame((state) => {
    const p = scrollRef.current;
    const ph = phasesRef.current || {};
    const hero      = ph.hero      ?? 0;
    const anatomy   = ph.anatomy   ?? 0;
    const problem   = ph.problem   ?? 0;
    const treatment = ph.treatment ?? 0;
    const result    = ph.result    ?? 0;

    const explodeTarget = anatomy * (1 - problem);
    explodeRef.current = lerp(explodeRef.current, explodeTarget, 0.08);
    labelsVisibilityRef.current = lerp(
      labelsVisibilityRef.current,
      Math.max(0, anatomy - problem * 1.5),
      0.1
    );

    const plaqueTarget = Math.max(0, Math.min(1, problem * 1.3) * (1 - treatment));
    plaqueRef.current = lerp(plaqueRef.current, plaqueTarget, 0.07);

    const partTarget = treatment * (1 - result * 0.5);
    particleRef.current = lerp(particleRef.current, partTarget, 0.1);

    // ---- Enamel material tween ----
    const em = enamelMatRef.current;
    if (em) {
      const c = new THREE.Color();
      c.copy(enamelHealthy);
      // mix toward dirty plaque colour (yellow-brown) — strong in problem
      c.lerp(enamelPlaque, Math.min(1, plaqueRef.current * 1.0));
      // toward bright result colour
      c.lerp(enamelBright, result * 0.55);
      em.color.copy(c);
      em.roughness = lerp(0.20, 0.85, plaqueRef.current);
      em.clearcoat = lerp(1.0, 0.10, plaqueRef.current);
      em.clearcoatRoughness = lerp(0.08, 0.85, plaqueRef.current);
      // Sheen brighter on result for premium feel
      em.sheen = lerp(1.0, 1.4, result);
      em.sheenColor.setRGB(
        lerp(0.96, 1.0, result),
        lerp(0.85, 0.94, result),
        lerp(0.78, 0.88, result)
      );
      // when exploded, enamel becomes translucent
      em.transmission = lerp(0, 0.40, explodeRef.current);
      em.opacity = lerp(1, 0.72, explodeRef.current);
      em.transparent = true;
      // subtle emissive bump during result for a "polished" highlight
      if (em.emissive) {
        em.emissive.setRGB(
          0.04 * result,
          0.03 * result,
          0.02 * result
        );
      }
    }

    // ---- CAMERA ----
    let camX = 0, camY = 0, camZ = 2.1;
    let lookX = 0, lookY = 0.4, lookZ = 0;

    // Hero: close-up of upper crown area, framed to the right of viewport
    camZ = lerp(1.3, 2.2, hero);
    camX = lerp(0.9, 0.7, hero);
    camY = lerp(0.6, 0.4, hero);
    lookX = lerp(0.5, 0.35, hero);
    lookY = lerp(0.4, 0.25, hero);

    // Anatomy: pull back & tilt to show whole tooth (tooth on RIGHT, text on LEFT)
    camZ = lerp(camZ, 4.2, anatomy);
    camX = lerp(camX, isDesktop ? 0.6 : 0.0, anatomy);
    camY = lerp(camY, 0.05, anatomy);
    lookX = lerp(lookX, isDesktop ? -1.2 : 0, anatomy);
    lookY = lerp(lookY, -0.1, anatomy);

    // Problem: tooth on LEFT (text on RIGHT) — frame crown for plaque
    camZ = lerp(camZ, 3.4, problem);
    camX = lerp(camX, isDesktop ? 0.4 : 0.0, problem);
    camY = lerp(camY, 0.2, problem);
    lookX = lerp(lookX, isDesktop ? 1.2 : 0, problem);
    lookY = lerp(lookY, 0.25, problem);

    // Treatment: tooth on RIGHT (text on LEFT) — frame crown for particles
    camZ = lerp(camZ, 3.0, treatment);
    camX = lerp(camX, isDesktop ? -0.4 : 0.0, treatment);
    camY = lerp(camY, 0.15, treatment);
    lookX = lerp(lookX, isDesktop ? -1.0 : 0, treatment);
    lookY = lerp(lookY, 0.2, treatment);

    // Result: cinematic horizontal orbit
    const orbitAngle = result * Math.PI * 1.4 + state.clock.elapsedTime * 0.10;
    const orbitR = lerp(3.2, 2.8, result);
    camX = lerp(camX, Math.sin(orbitAngle) * orbitR, result);
    camZ = lerp(camZ, Math.cos(orbitAngle) * orbitR, result);
    camY = lerp(camY, 0.25 + Math.sin(state.clock.elapsedTime * 0.18) * 0.06, result);
    lookX = lerp(lookX, 0, result);
    lookY = lerp(lookY, 0.1, result);

    camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.07);
    camera.lookAt(lookX, lookY, lookZ);

    // ---- LIGHTING ----
    if (keyLight.current && rimLight.current && fillLight.current) {
      // Problem dramatically dims; result brightens to premium studio
      const keyI = 1.0 + 0.4 * hero - 0.75 * problem + 0.4 * treatment + 0.95 * result;
      const rimI = 1.3 + 0.4 * hero - 0.55 * problem + 0.5 * treatment + 0.7  * result;
      const fillI = 0.35 + 0.2 * anatomy - 0.25 * problem + 0.45 * treatment + 0.6 * result;
      keyLight.current.intensity = lerp(keyLight.current.intensity, Math.max(0.05, keyI), 0.08);
      rimLight.current.intensity = lerp(rimLight.current.intensity, Math.max(0.05, rimI), 0.08);
      fillLight.current.intensity = lerp(fillLight.current.intensity, Math.max(0.05, fillI), 0.08);

      // KEY light colour: warm → cool/desaturated in problem → bright white in result
      const warm = new THREE.Color("#fff1e0");
      const cool = new THREE.Color("#6b7783");
      const pure = new THREE.Color("#ffffff");
      const kCol = warm.clone().lerp(cool, problem * 0.85);
      kCol.lerp(pure, result * 0.85);
      keyLight.current.color.copy(kCol);

      // RIM light tints peach during treatment → soft amber in result
      const rimPeach = new THREE.Color("#d68c7a");
      const rimAmber = new THREE.Color("#ffd9c0");
      const rimDim = new THREE.Color("#3d4a55");
      const rCol = rimPeach.clone().lerp(rimDim, problem * 0.6);
      rCol.lerp(rimAmber, Math.max(treatment, result));
      rimLight.current.color.copy(rCol);
    }

    // Dim the env-map intensity during the Problem phase so the diseased
    // colour & dark plaque actually read, then boost back for Result.
    if (scene && "environmentIntensity" in scene) {
      const envI = lerp(1.0, 0.3, plaqueRef.current) * (1 + 0.3 * result);
      scene.environmentIntensity = lerp(
        scene.environmentIntensity ?? 1,
        envI,
        0.08
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight
        ref={keyLight}
        position={[3, 4, 5]}
        intensity={1.05}
        color="#fff1e0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        ref={rimLight}
        position={[-3.5, 1.5, -3]}
        intensity={1.3}
        color="#d68c7a"
      />
      <pointLight
        ref={fillLight}
        position={[0, -2, 3]}
        intensity={0.4}
        color="#fff0e5"
        distance={8}
      />

      <Molar
        enamelMatRef={enamelMatRef}
        explodeRef={explodeRef}
        plaqueRef={plaqueRef}
        isDesktop={isDesktop}
      />
      <PlaqueCracks intensityRef={plaqueRef} />
      <HealParticles intensityRef={particleRef} />
      <AnatomyLabels visibilityRef={labelsVisibilityRef} />

      <ContactShadows
        position={[0, -2.0, 0]}
        opacity={0.35}
        scale={10}
        blur={2.4}
        far={3}
        color="#3a2a1f"
      />
    </>
  );
}

export default function ToothScene() {
  const scrollRef = useScrollProgressRef();
  const phasesRef = usePhaseIntensitiesRef();
  const { w } = useViewport();
  const isDesktop = w >= 1024;

  return (
    <div
      data-testid="tooth-canvas"
      className="pointer-events-none fixed left-0 right-0 top-0 h-[55vh] sm:inset-0 sm:h-auto z-0 opacity-90 sm:opacity-100"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [1.0, 0.8, 1.6], fov: 38 }}
        dpr={[1, 1.8]}
        shadows
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        <SceneController scrollRef={scrollRef} phasesRef={phasesRef} isDesktop={isDesktop} />
        <Environment preset="studio" background={false} />
      </Canvas>
    </div>
  );
}
