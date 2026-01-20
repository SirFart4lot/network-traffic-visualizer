import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';

interface NodeData {
    id: string;
    region: string;
    latency: number;
    status: 'online' | 'warning' | 'critical';
    position: THREE.Vector3;
}

interface ArcData {
    id: string;
    start: THREE.Vector3;
    end: THREE.Vector3;
}

const latLongToVector3 = (lat: number, lon: number, radius: number): THREE.Vector3 => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
    );
};

const Arc = ({ start, end }: { start: THREE.Vector3; end: THREE.Vector3 }) => {
    const curve = useMemo(() => {
        const dist = start.distanceTo(end);
        const midPoint = new THREE.Vector3()
            .addVectors(start, end)
            .multiplyScalar(0.5)
            .normalize()
            .multiplyScalar(2 + dist * 0.4);

        return new THREE.QuadraticBezierCurve3(start, midPoint, end);
    }, [start, end]);

    const points = useMemo(() => curve.getPoints(50), [curve]);
    const lineGeometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

    return (
        <>
            <line geometry={lineGeometry}>
                <lineBasicMaterial color="#00f2ff" transparent opacity={0.2} />
            </line>
            <Pulse curve={curve} />
        </>
    );
};

const Pulse = ({ curve }: { curve: THREE.QuadraticBezierCurve3 }) => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            const t = (state.clock.elapsedTime * 0.3) % 1;
            const pos = curve.getPoint(t);
            meshRef.current.position.copy(pos);
        }
    });

    return (
        <Sphere ref={meshRef} args={[0.02, 8, 8]}>
            <meshBasicMaterial color="#00f2ff" transparent opacity={0.8} />
        </Sphere>
    );
};

const Stars = () => {
    const count = 1000;
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const r = 10 + Math.random() * 20;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.random() * Math.PI;
            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            pos[i * 3 + 2] = r * Math.cos(phi);
        }
        return pos;
    }, []);

    return (
        <points>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.3} sizeAttenuation />
        </points>
    );
};

const GlobeScene = () => {
    const globeRef = useRef<THREE.Group>(null);
    const [hoveredNode, setHoveredNode] = useState<NodeData | null>(null);

    const nodes = useMemo(() => {
        const regions = ['North America', 'Europe', 'Asia Pacific', 'South America', 'Africa', 'Oceania'];
        return Array.from({ length: 15 }, (_, i) => {
            const lat = (Math.random() - 0.5) * 160;
            const lon = (Math.random() - 0.5) * 360;
            const status: NodeData['status'] = Math.random() > 0.8 ? 'warning' : 'online';
            return {
                id: `node-${i}`,
                region: regions[Math.floor(Math.random() * regions.length)],
                latency: Math.floor(Math.random() * 80) + 20,
                status,
                position: latLongToVector3(lat, lon, 2),
            };
        });
    }, []);

    const arcs = useMemo(() => {
        return Array.from({ length: 8 }, (_, i) => {
            const startIdx = Math.floor(Math.random() * nodes.length);
            const endIdx = (startIdx + Math.floor(Math.random() * (nodes.length - 1)) + 1) % nodes.length;
            return {
                id: `arc-${i}`,
                start: nodes[startIdx].position,
                end: nodes[endIdx].position,
            };
        });
    }, [nodes]);

    useFrame((state) => {
        if (globeRef.current) {
            globeRef.current.rotation.y += 0.002;
        }
    });

    return (
        <group ref={globeRef}>
            {/* Main Globe Mesh */}
            <Sphere args={[2, 64, 64]}>
                <meshPhongMaterial
                    color="#0a0a20"
                    emissive="#002244"
                    specular="#44f2ff"
                    shininess={100}
                    transparent
                    opacity={0.9}
                />
            </Sphere>

            {/* Atmospheric Halo */}
            <Sphere args={[2.05, 64, 64]}>
                <meshBasicMaterial
                    color="#00f2ff"
                    transparent
                    opacity={0.05}
                    side={THREE.BackSide}
                />
            </Sphere>

            {/* Wireframe for grid effect */}
            <Sphere args={[2.01, 40, 40]}>
                <meshBasicMaterial color="#00f2ff" wireframe transparent opacity={0.15} />
            </Sphere>

            {/* Nodes */}
            {nodes.map((node) => (
                <group key={node.id} position={node.position}>
                    <Sphere args={[0.06, 16, 16]}
                        onPointerOver={() => setHoveredNode(node)}
                        onPointerOut={() => setHoveredNode(null)}
                    >
                        <meshBasicMaterial
                            color={node.status === 'online' ? '#00f2ff' : '#ff00ff'}
                        />
                    </Sphere>

                    {/* Subtle glow around node */}
                    <Sphere args={[0.12, 16, 16]}>
                        <meshBasicMaterial
                            color={node.status === 'online' ? '#00f2ff' : '#ff00ff'}
                            transparent
                            opacity={0.3}
                        />
                    </Sphere>

                    {hoveredNode?.id === node.id && (
                        <Html distanceFactor={10}>
                            <div className="glass-panel p-3 rounded-lg pointer-events-none whitespace-nowrap">
                                <div className="text-xs font-bold text-cyber-blue uppercase tracking-wider mb-1">
                                    {node.region} Node
                                </div>
                                <div className="grid grid-cols-2 gap-x-4 text-[10px]">
                                    <span className="text-gray-400">Latency:</span>
                                    <span className="text-white text-right">{node.latency}ms</span>
                                    <span className="text-gray-400">Status:</span>
                                    <span className={node.status === 'online' ? 'text-green-400 text-right' : 'text-magenta-400 text-right'}>
                                        {node.status.toUpperCase()}
                                    </span>
                                </div>
                            </div>
                        </Html>
                    )}
                </group>
            ))}

            {/* Arcs & Pulses */}
            {arcs.map((arc) => (
                <Arc key={arc.id} start={arc.start} end={arc.end} />
            ))}
            <Stars />
        </group>
    );
};

export const GlobeCanvas = () => {
    return (
        <div className="w-full h-full relative">
            <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 6], fov: 45 }}>
                <ambientLight intensity={1.5} />
                <pointLight position={[10, 10, 10]} intensity={50} color="#00f2ff" />
                <pointLight position={[-10, -10, 10]} intensity={30} color="#ff00ff" />
                <GlobeScene />
                <OrbitControls
                    enablePan={false}
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 1.5}
                    minPolarAngle={Math.PI / 3}
                />
            </Canvas>
        </div>
    );
};
