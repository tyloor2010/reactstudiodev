---
title: React Three Fiber
summary: Build three.js scenes with React components and hooks.
category: frontend-development
subcategory: 3d-graphics
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 9.8.2
released: 2026-10-14
verified: 2026-12-31
supportedVersions: react >=19 <19.4, three >=0.156
repositoryUrl: https://github.com/pmndrs/react-three-fiber
documentationUrl: https://r3f.docs.pmnd.rs/getting-started/introduction
purpose: React Three Fiber is a React renderer for three.js. Every three.js object becomes a JSX element, so scenes can be split into components, share state and react to clicks.
solves:
  - Keeping a three.js scene in step with React state
  - Pointer events on 3D objects
  - Cleaning up graphics memory
useCases:
  - Product configurators
  - 3D parts of a React site
  - Interactive data in three dimensions
languages:
  - typescript
  - javascript
technologies:
  - react
  - webgl
tags:
  - 3d
  - graphics
  - rendering
packages:
  - manager: npm
    name: "@react-three/fiber"
installation:
  - label: npm
    command: npm install @react-three/fiber
  - label: pnpm
    command: pnpm add @react-three/fiber
  - label: Yarn
    command: yarn add @react-three/fiber
  - label: Bun
    command: bun add @react-three/fiber
dependencies:
  - buffer
  - zustand
  - its-fine
  - base64-js
  - scheduler
  - "@types/webxr"
  - suspend-react
  - "@babel/runtime"
  - react-use-measure
  - use-sync-external-store
alternatives:
  - libraries/three-js
---

## How it works

`Canvas` creates the scene, camera and renderer. Lowercase elements such as `mesh` create the three.js class with that name, and `args` passes constructor arguments. `useFrame` runs before each frame: change objects through refs there, because setting React state sixty times a second is slow. Objects are disposed when their component is removed.

## Example

```tsx
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type { Mesh } from "three";

function SpinningBox() {
  const mesh = useRef<Mesh>(null);
  const [active, setActive] = useState(false);

  useFrame((_state, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta;
  });

  return (
    <mesh ref={mesh} scale={active ? 1.4 : 1} onClick={() => setActive((value) => !value)}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={active ? "tomato" : "teal"} />
    </mesh>
  );
}

export function Scene() {
  return (
    <Canvas camera={{ position: [2, 2, 3], fov: 50 }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 2]} intensity={3} />
      <SpinningBox />
    </Canvas>
  );
}
```
