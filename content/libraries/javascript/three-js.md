---
title: three.js
summary: 3D scenes in the browser, with cameras, lights, materials and model loading.
category: frontend-development
subcategory: 3d-graphics
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 0.188.0
released: 2026-12-21
verified: 2026-12-31
repositoryUrl: https://github.com/mrdoob/three.js
websiteUrl: https://threejs.org/
documentationUrl: https://threejs.org/docs/
purpose: three.js hides the low-level details of WebGL and WebGPU behind objects such as meshes, lights and cameras.
solves:
  - Writing shaders and buffers by hand for ordinary 3D
  - Loading models made in tools such as Blender
useCases:
  - Product viewers
  - Browser games
  - Scientific and architectural visualization
languages:
  - typescript
  - javascript
technologies:
  - webgl
tags:
  - 3d
  - graphics
  - rendering
packages:
  - manager: npm
    name: three
installation:
  - label: npm
    command: npm install three
  - label: pnpm
    command: pnpm add three
  - label: Yarn
    command: yarn add three
  - label: Bun
    command: bun add three
platforms:
  - Browser
alternatives:
  - libraries/react-three-fiber
---

## How it works

A scene is a tree of objects. A mesh joins a geometry with a material, and the renderer draws the scene from a camera on every frame. Geometries, materials and textures hold memory on the graphics card, so call `dispose` when they are no longer needed. Limiting the pixel ratio keeps phones fast.

## Example

```ts
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export function showCube(container: HTMLElement) {
  const { clientWidth: width, clientHeight: height } = container;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
  camera.position.set(2, 2, 3);

  const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: "teal" }),
  );
  const sun = new THREE.DirectionalLight("white", 3);
  sun.position.set(3, 5, 2);
  scene.add(cube, sun, new THREE.AmbientLight("white", 0.6));

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  container.append(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  renderer.setAnimationLoop(() => {
    controls.update();
    renderer.render(scene, camera);
  });
  return () => renderer.setAnimationLoop(null);
}
```
