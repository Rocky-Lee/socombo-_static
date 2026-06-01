import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const imageUrls = [
  '/assets/prod1.jpg',
  '/assets/prod2.jpg',
  '/assets/prod3.jpg',
  '/assets/prod4.jpg',
  '/assets/prod5.jpg',
];

const CARD_WIDTH = 0.75;
const CARD_HEIGHT = 1;

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    function onChange(e: MediaQueryListEvent | MediaQueryList) {
      setIsMobile(e.matches);
    }
    onChange(mq);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isMobile;
}

// Custom shader for cylindrical card
const cylinderCardVertexShader = `
  uniform float rotation;
  varying vec2 vUv;
  #define PI 3.141592653

  vec3 getCylindricalPosition(vec3 pos, float radius, float tilt, float rOffset) {
    float angle = pos.x / radius;
    vec3 cylindrical = vec3(sin(angle) * radius, pos.y, cos(angle) * radius);
    float y_rot = angle + rOffset + tilt;
    mat3 rotMat = mat3(
      cos(y_rot), 0.0, sin(y_rot),
      0.0, 1.0, 0.0,
      -sin(y_rot), 0.0, cos(y_rot)
    );
    return rotMat * cylindrical;
  }

  void main() {
    float radius = 3.0;
    vec3 localPos = vec3(rotation * radius, position.y, position.z);
    vec4 worldPos = modelMatrix * instanceMatrix * vec4(localPos, 1.0);
    float angle = worldPos.x / radius;
    float t = clamp((angle + PI) / (2.0 * PI), 0.0, 1.0);
    float tilt = t * 1.2 - 0.6;
    vec3 transformed = getCylindricalPosition(localPos, radius, tilt, rotation);
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(transformed, 1.0);
  }
`;

const cylinderCardFragmentShader = `
  precision mediump float;
  uniform sampler2D map;
  uniform float opacity;
  varying vec2 vUv;

  void main() {
    vec4 texColor = texture2D(map, vUv);
    gl_FragColor = vec4(texColor.rgb, texColor.a * opacity);
  }
`;

interface CarouselCardProps {
  texture: THREE.Texture;
  index: number;
  total: number;
  scrollProgress: React.MutableRefObject<number>;
  scrollVelocity: React.MutableRefObject<number>;
}

function CarouselCard({ texture, index, total, scrollProgress, scrollVelocity }: CarouselCardProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const baseRotation = ((index - (total - 1) / 2) / total) * Math.PI * 2;

  const uniforms = useMemo(() => ({
    map: { value: texture },
    opacity: { value: 1.0 },
    rotation: { value: baseRotation },
  }), [texture, baseRotation]);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(time) * 0.05 + scrollProgress.current * Math.PI * 2;
      meshRef.current.rotation.z = Math.cos(time * 0.5) * 0.02 + scrollVelocity.current * 0.01;
    }
    if (materialRef.current) {
      materialRef.current.uniforms.rotation.value = baseRotation;
    }
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, 1]}
      position={[(index - (total - 1) / 2) * (CARD_WIDTH + 0.1), 0, 0]}
    >
      <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={cylinderCardVertexShader}
        fragmentShader={cylinderCardFragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  );
}

function CarouselGroup() {
  const textures = useTexture(imageUrls);
  const groupRef = useRef<THREE.Group>(null);
  const { height } = useThree((state) => state.viewport);
  const scrollProgress = useRef(0);
  const scrollVelocity = useRef(0);
  const lastScrollY = useRef(0);

  useFrame(() => {
    const sy = window.scrollY;
    scrollVelocity.current = sy - lastScrollY.current;
    scrollProgress.current = Math.min(sy / (window.innerHeight * 2), 1);
    lastScrollY.current = sy;

    if (groupRef.current) {
      groupRef.current.rotation.x = scrollVelocity.current * 0.005 + scrollProgress.current * Math.PI * 2;
    }
  });

  return (
    <group>
      {/* Background plane */}
      <mesh scale={[15, height, 1]} position={[0, 0, -5]}>
        <planeGeometry />
        <meshBasicMaterial color="#000000" />
      </mesh>
      {/* Card group */}
      <group ref={groupRef}>
        {textures.map((tex, i) => (
          <CarouselCard
            key={i}
            texture={tex}
            index={i}
            total={imageUrls.length}
            scrollProgress={scrollProgress}
            scrollVelocity={scrollVelocity}
          />
        ))}
      </group>
    </group>
  );
}

export default function CarouselScene() {
  const isMobile = useIsMobile();

  return (
    <div
      style={{
        width: '100%',
        height: isMobile ? '40vh' : '60vh',
        transform: isMobile ? 'rotateX(8deg) rotateY(-3deg)' : 'rotateX(15deg) rotateY(-5deg)',
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: isMobile ? 55 : 45 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: !isMobile, alpha: true }}
      >
        <ambientLight intensity={1.5} />
        <CarouselGroup />
      </Canvas>
    </div>
  );
}
