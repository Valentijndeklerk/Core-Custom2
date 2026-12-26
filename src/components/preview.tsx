"use client";

import { useGLTF, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";


interface PreviewProps {
    color: string;
}
export function Preview({ color }: PreviewProps) {
    const { scene } = useGLTF("./coreon.glb");

    useEffect(() => {
        const led = scene.getObjectByName("node_0_mesh252") as THREE.Mesh
        if (led instanceof THREE.Mesh) {
            led.material = new THREE.MeshStandardMaterial({
                color: color,
                emissive: color,
                emissiveIntensity: 2,
            });
        }
    }, [scene, color]);

    return (
        <Canvas camera={{ position: [3, 3, 5], fov: 50 }}>
            <ambientLight intensity={1} />
            <directionalLight position={[5, 5, 5]} intensity={2} />

            <primitive object={scene} scale={5} />

            <OrbitControls />
        </Canvas>
    );
}