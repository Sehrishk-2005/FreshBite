import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

// Mouse ki position (-1 se 1). Canvas peeche hai isliye window se pakadte hain.
const mouse = { x: 0, y: 0 };

function Shape({ type, color }) {
  switch (type) {
    case "ico":
      return (
        <>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={color} roughness={0.3} flatShading />
        </>
      );
    case "torus":
      return (
        <>
          <torusGeometry args={[1, 0.38, 24, 64]} />
          <meshStandardMaterial color={color} roughness={0.25} metalness={0.2} />
        </>
      );
    case "octa":
      return (
        <>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={color} roughness={0.3} flatShading />
        </>
      );
    default:
      return (
        <>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color={color} roughness={0.2} />
        </>
      );
  }
}

function Scene() {
  const group = useRef();
  const items = useMemo(
    () => [
      { p: [-3.6, 1.8, 0.5], s: 0.45, c: "#8fd16a", t: "ico" },
      { p: [-2.2, -1.9, 1.2], s: 0.35, c: "#ffb347", t: "sphere" },
      { p: [0.3, 2.5, -0.5], s: 0.5, c: "#ff7a59", t: "torus" },
      { p: [4.6, 2.0, 0.8], s: 0.4, c: "#dff0d8", t: "octa" },
      { p: [4.9, -1.8, 1], s: 0.55, c: "#8fd16a", t: "sphere" },
      { p: [1.2, -2.7, 0.4], s: 0.38, c: "#ffd166", t: "ico" },
      { p: [-4.6, -0.4, -0.5], s: 0.3, c: "#ff7a59", t: "sphere" },
      { p: [2.2, 0.6, 2], s: 0.25, c: "#ffffff", t: "sphere" },
    ],
    []
  );

  useFrame((_, dt) => {
    const g = group.current;
    const k = Math.min(1, dt * 3);
    g.rotation.y += (mouse.x * 0.5 - g.rotation.y) * k;
    g.rotation.x += (-mouse.y * 0.3 - g.rotation.x) * k;
    g.position.x += (mouse.x * 0.4 - g.position.x) * k;
    g.position.y += (mouse.y * 0.3 - g.position.y) * k;
  });

  return (
    <group ref={group}>
      {/* Bada hilta hua green blob */}
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
        <mesh position={[2.6, 0, -2]} scale={2.5}>
          <sphereGeometry args={[1, 64, 64]} />
          <MeshDistortMaterial color="#1f7a3a" distort={0.45} speed={2.2} roughness={0.25} />
        </mesh>
      </Float>
      {items.map((it, i) => (
        <Float key={i} speed={1.5 + (i % 3) * 0.5} rotationIntensity={1.5} floatIntensity={2}>
          <mesh position={it.p} scale={it.s}>
            <Shape type={it.t} color={it.c} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function Hero3D() {
  useEffect(() => {
    const move = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 6, 5]} intensity={2} />
        <pointLight position={[-5, -3, 3]} intensity={25} color="#8fd16a" />
        <Scene />
      </Canvas>
    </div>
  );
}
