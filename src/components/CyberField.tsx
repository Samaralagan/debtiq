import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, Line, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Code snippets that will float around
const CODE_SNIPPETS = [
  'if (security === true)',
  'encrypt(data)',
  'validate(user)',
  'catch (error)',
  'async function secure()',
  'const auth = await login()',
  'try { protect() }',
  'while (vulnerable) { patch() }',
  'class Firewall {',
  'scanForThreats()',
  'hash(password)',
  'decode(token)',
  'monitor(network)',
  'alert(threat)',
  'block(ip)',
];

function CodeParticles() {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.InstancedMesh>(null!);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 30; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 80,
          (Math.random() - 0.5) * 60,
          (Math.random() - 0.5) * 40
        ] as [number, number, number],
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI] as [number, number, number],
        speed: 0.01 + Math.random() * 0.02,
        code: CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)],
        color: Math.random() > 0.5 ? '#00ff88' : '#0088ff'
      });
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }

    particles.forEach((particle, i) => {
      const object = groupRef.current?.children[i];
      if (object) {
        object.position.y += Math.sin(state.clock.elapsedTime + i) * 0.01;
        object.rotation.z += particle.speed;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {particles.map((particle, i) => (
        <Text
          key={i}
          position={particle.position}
          rotation={particle.rotation}
          fontSize={0.8}
          color={particle.color}
          anchorX="center"
          anchorY="middle"
          font="/fonts/monospace.woff"
        >
          {particle.code}
        </Text>
      ))}
    </group>
  );
}

function NetworkNodes() {
  const nodesRef = useRef<THREE.Group>(null!);
  const linesRef = useRef<THREE.Group>(null!);

  const nodes = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 15; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 60,
          (Math.random() - 0.5) * 40,
          (Math.random() - 0.5) * 30
        ] as [number, number, number],
        connections: Math.floor(Math.random() * 3) + 1
      });
    }
    return temp;
  }, []);

  const connections = useMemo(() => {
    const temp = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = 0; j < nodes[i].connections; j++) {
        const targetIndex = Math.floor(Math.random() * nodes.length);
        if (targetIndex !== i) {
          temp.push({
            start: nodes[i].position,
            end: nodes[targetIndex].position,
            opacity: 0.3 + Math.random() * 0.4
          });
        }
      }
    }
    return temp;
  }, [nodes]);

  useFrame((state) => {
    if (nodesRef.current) {
      nodesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.1;
      nodesRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group>
      <group ref={nodesRef}>
        {nodes.map((node, i) => (
          <Sphere key={i} position={node.position} args={[0.3, 8, 8]}>
            <meshStandardMaterial
              color="#00ff88"
              emissive="#00ff88"
              emissiveIntensity={0.2}
              transparent
              opacity={0.8}
            />
          </Sphere>
        ))}
      </group>

      <group ref={linesRef}>
        {connections.map((connection, i) => (
          <Line
            key={i}
            points={[connection.start, connection.end]}
            color="#0088ff"
            lineWidth={1}
            transparent
            opacity={connection.opacity}
          />
        ))}
      </group>
    </group>
  );
}

function SecurityIcons() {
  const iconsRef = useRef<THREE.Group>(null!);

  const securityElements = useMemo(() => {
    const elements = [];
    const icons = ['🔒', '🛡️', '🔐', '⚡', '🔍', '🚨'];

    for (let i = 0; i < 20; i++) {
      elements.push({
        position: [
          (Math.random() - 0.5) * 100,
          (Math.random() - 0.5) * 80,
          (Math.random() - 0.5) * 50
        ] as [number, number, number],
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI] as [number, number, number],
        icon: icons[Math.floor(Math.random() * icons.length)],
        speed: 0.005 + Math.random() * 0.01,
        scale: 0.5 + Math.random() * 0.5
      });
    }
    return elements;
  }, []);

  useFrame((state) => {
    if (iconsRef.current) {
      iconsRef.current.rotation.z += 0.003;
    }

    securityElements.forEach((element, i) => {
      const object = iconsRef.current?.children[i];
      if (object) {
        object.rotation.y += element.speed;
        object.position.x += Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.02;
      }
    });
  });

  return (
    <group ref={iconsRef}>
      {securityElements.map((element, i) => (
        <Text
          key={i}
          position={element.position}
          rotation={element.rotation}
          fontSize={element.scale}
          color="#ff6b00"
          anchorX="center"
          anchorY="middle"
        >
          {element.icon}
        </Text>
      ))}
    </group>
  );
}

function BinaryStream() {
  const streamRef = useRef<THREE.Group>(null!);
  const [binaryData, setBinaryData] = useState(() => {
    const data = [];
    for (let i = 0; i < 50; i++) {
      data.push({
        id: i,
        position: [
          (Math.random() - 0.5) * 120,
          30 - (i * 2),
          (Math.random() - 0.5) * 20
        ] as [number, number, number],
        value: Math.random() > 0.5 ? '1' : '0',
        speed: 0.1 + Math.random() * 0.2,
        y: 30 - (i * 2)
      });
    }
    return data;
  });

  useFrame((state, delta) => {
    setBinaryData(prevData =>
      prevData.map(bit => {
        const newY = bit.y - bit.speed;
        if (newY < -40) {
          return {
            ...bit,
            y: 40,
            value: Math.random() > 0.5 ? '1' : '0'
          };
        }
        return { ...bit, y: newY };
      })
    );
  });

  return (
    <group ref={streamRef}>
      {binaryData.map((bit) => (
        <Text
          key={bit.id}
          position={[bit.position[0], bit.y, bit.position[2]]}
          fontSize={1}
          color="#00ff88"
          anchorX="center"
          anchorY="middle"
        >
          {bit.value}
        </Text>
      ))}
    </group>
  );
}

export default function CyberField() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 50], fov: 75 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#0088ff" />

        <CodeParticles />
        <NetworkNodes />
        <SecurityIcons />
        <BinaryStream />

        {/* Background grid effect */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -30, 0]}>
          <planeGeometry args={[200, 200]} />
          <meshBasicMaterial
            color="#001122"
            transparent
            opacity={0.1}
            wireframe
          />
        </mesh>
      </Canvas>
    </div>
  );
}
