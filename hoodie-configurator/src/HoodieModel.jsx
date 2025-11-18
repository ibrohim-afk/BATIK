import { useEffect, useRef } from 'react';
import { useGLTF, Decal, useTexture } from '@react-three/drei';
import * as THREE from 'three';

export default function HoodieModel({ designImage }) {
  const { scene, nodes } = useGLTF('/urban_streetwear_hoodie__3d_clothing.glb');
  const meshRef = useRef();
  
  // Load texture from uploaded image
  const texture = designImage ? useTexture(designImage) : null;

  useEffect(() => {
    // Log all nodes for debugging
    console.log('=== GLB Nodes ===');
    console.log(nodes);
    
    // Traverse and log all meshes
    scene.traverse((child) => {
      if (child.isMesh) {
        console.log('Mesh found:', child.name, child);
      }
    });
  }, [scene, nodes]);

  // Find the main mesh (usually the first mesh or largest mesh)
  useEffect(() => {
    let mainMesh = null;
    let maxVertices = 0;

    scene.traverse((child) => {
      if (child.isMesh) {
        const vertexCount = child.geometry.attributes.position?.count || 0;
        if (vertexCount > maxVertices) {
          maxVertices = vertexCount;
          mainMesh = child;
        }
      }
    });

    if (mainMesh) {
      meshRef.current = mainMesh;
      console.log('Main mesh selected:', mainMesh.name, 'with', maxVertices, 'vertices');
    }
  }, [scene]);

  return (
    <group>
      <primitive object={scene} scale={2} position={[0, -1, 0]} />
      
      {/* Decal will be applied to the main mesh */}
      {texture && meshRef.current && (
        <Decal
          position={[0, 0.5, 0.5]}
          rotation={[0, 0, 0]}
          scale={[0.5, 0.5, 0.5]}
          mesh={meshRef.current}
          map={texture}
          polygonOffsetFactor={-1}
        />
      )}
    </group>
  );
}

// Preload the model
useGLTF.preload('/urban_streetwear_hoodie__3d_clothing.glb');
