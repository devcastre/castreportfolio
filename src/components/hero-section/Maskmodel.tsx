"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface MaskmodelProps {
  /** Path to the model inside /public */
  modelPath?: string;
  className?: string;
  /** 1 = instant (like the old version), lower = softer follow */
  smoothing?: number;
}

/**
 * 3D mask that stares at the mouse.
 *
 * Put your model in /public/models/3dface.gltf (or pass `modelPath`).
 * Render this inside your hero section. The wrapper fills its parent, so the
 * parent needs `position: relative` (and a height).
 */
export default function Maskmodel({
  modelPath = "/models/3dface.gltf",
  className = "",
  smoothing = 0.15,
}: MaskmodelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // ---- Scene / camera / renderer ----
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    // ---- Lights ----
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(2, 2, 5).normalize();
    scene.add(directionalLight);

    // ---- State ----
    let model: THREE.Object3D | null = null;
    let frameId = 0;
    let disposed = false;
    const lookTarget = new THREE.Vector3(0, 0, 2);
    const dummy = new THREE.Object3D(); // used to compute the target rotation

    // ---- Responsive placement (same breakpoint as before) ----
    const updateModelPosition = (): void => {
      if (window.innerWidth <= 768) {
        model?.position.set(0, 1, 0);
        camera.position.set(-0.15, 0, 5);
      }
      else if (window.innerWidth <= 1024) {
        model?.position.set(1.5, 0, 0);
        camera.position.set(-1.5, 0, 5);
      } else {
        model?.position.set(2.5, 0, 0);
        camera.position.set(-1.5, 0, 5);
      }
    };
    updateModelPosition();

    // ---- Load model ----
    const loader = new GLTFLoader();
    loader.load(
      modelPath,
      (gltf) => {
        if (disposed) return;
        model = gltf.scene;
        model.scale.set(0.3, 0.3, 0.3);
        model.rotation.set(Math.PI / 2, Math.PI / 2, 0);
        scene.add(model);
        updateModelPosition();
      },
      undefined,
      (error) => console.error("Error loading model:", error)
    );

    // ---- Mouse -> look target ----
    const onPointerMove = (event: PointerEvent): void => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      lookTarget.set(x * 2, y * 2, 2);
    };
    window.addEventListener("pointermove", onPointerMove);

    // ---- Resize ----
    const onResize = (): void => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateModelPosition();
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", onResize);

    // ---- Render loop ----
    const animate = (): void => {
      frameId = requestAnimationFrame(animate);
      if (model) {
        dummy.position.copy(model.position);
        dummy.lookAt(lookTarget);
        model.quaternion.slerp(dummy.quaternion, smoothing);
      }
      renderer.render(scene, camera);
    };
    animate();

    // ---- Cleanup (important in Next.js / React strict mode) ----
    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      resizeObserver.disconnect();

      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry?.dispose();
          const materials = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          materials.forEach((m) => {
            Object.values(m).forEach((v) => {
              if (v instanceof THREE.Texture) v.dispose();
            });
            m.dispose();
          });
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [modelPath, smoothing]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}