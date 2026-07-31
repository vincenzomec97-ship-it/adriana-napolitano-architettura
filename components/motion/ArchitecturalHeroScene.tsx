"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import styles from "./ArchitecturalHeroScene.module.css";

type ArchitecturalHeroSceneProps = Readonly<{
  fallback: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}>;

const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);

export function ArchitecturalHeroScene({
  fallback,
}: ArchitecturalHeroSceneProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;

    if (!stage) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const limitedCpu =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2;

    if (reducedMotion || limitedCpu) {
      return;
    }

    let disposed = false;
    let removeListeners = () => undefined;

    async function createScene() {
      try {
        const THREE = await import("three");

        if (disposed || !stage) {
          return;
        }

        const canvas = document.createElement("canvas");
        canvas.setAttribute("aria-hidden", "true");
        canvas.className = styles.canvas;
        stage.appendChild(canvas);

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          canvas,
          powerPreference: "high-performance",
        });

        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0.4, 1.6, 13.6);
        camera.lookAt(0, 0.1, 0);

        const model = new THREE.Group();
        model.rotation.set(-0.08, -0.34, -0.025);
        model.position.set(0.45, -0.25, 0);
        scene.add(model);

        const stoneMaterial = new THREE.MeshStandardMaterial({
          color: 0xd7b9e5,
          metalness: 0.04,
          roughness: 0.72,
        });
        const stoneSideMaterial = new THREE.MeshStandardMaterial({
          color: 0x8b679a,
          metalness: 0.02,
          roughness: 0.82,
        });
        const inkMaterial = new THREE.MeshStandardMaterial({
          color: 0x152230,
          metalness: 0.08,
          roughness: 0.66,
        });
        const accentMaterial = new THREE.MeshBasicMaterial({
          color: 0x8a3f94,
        });
        const pierMaterials = [
          stoneSideMaterial,
          stoneSideMaterial,
          stoneSideMaterial,
          stoneSideMaterial,
          stoneMaterial,
          stoneMaterial,
        ];

        const leftPier = new THREE.Mesh(
          new THREE.BoxGeometry(0.82, 4.15, 0.82, 2, 6, 2),
          pierMaterials,
        );
        leftPier.position.set(-1.58, -1.28, 0);
        leftPier.userData.restY = leftPier.position.y;
        model.add(leftPier);

        const rightPier = leftPier.clone();
        rightPier.position.x = 1.58;
        rightPier.userData.restY = rightPier.position.y;
        model.add(rightPier);

        const archShape = new THREE.Shape();
        archShape.moveTo(-2, 0);
        archShape.absarc(0, 0, 2, Math.PI, 0, true);
        archShape.lineTo(1.16, 0);
        archShape.absarc(0, 0, 1.16, 0, Math.PI, false);
        archShape.closePath();

        const archGeometry = new THREE.ExtrudeGeometry(archShape, {
          bevelEnabled: true,
          bevelSegments: 3,
          bevelSize: 0.06,
          bevelThickness: 0.06,
          curveSegments: 48,
          depth: 0.72,
        });
        archGeometry.center();

        const arch = new THREE.Mesh(archGeometry, [
          stoneMaterial,
          stoneSideMaterial,
        ]);
        arch.position.set(0, 1.47, -0.36);
        arch.userData.restY = arch.position.y;
        model.add(arch);

        const threshold = new THREE.Mesh(
          new THREE.BoxGeometry(4.45, 0.22, 1.5),
          inkMaterial,
        );
        threshold.position.set(0, -3.43, 0.15);
        model.add(threshold);

        const rearSlab = new THREE.Mesh(
          new THREE.BoxGeometry(5.6, 0.16, 4.4),
          new THREE.MeshStandardMaterial({
            color: 0xe6e3e9,
            metalness: 0,
            roughness: 0.96,
          }),
        );
        rearSlab.position.set(0, -3.62, -0.55);
        model.add(rearSlab);

        const keystone = new THREE.Mesh(
          new THREE.BoxGeometry(0.5, 0.7, 0.98),
          accentMaterial,
        );
        keystone.position.set(0, 2.52, 0.02);
        keystone.rotation.z = Math.PI / 4;
        keystone.userData.restY = keystone.position.y;
        model.add(keystone);

        const edgeMaterial = new THREE.LineBasicMaterial({
          color: 0x713487,
          transparent: true,
          opacity: 0.54,
        });

        [leftPier, rightPier, arch, threshold, rearSlab].forEach((mesh) => {
          const edges = new THREE.LineSegments(
            new THREE.EdgesGeometry(mesh.geometry, 28),
            edgeMaterial,
          );
          mesh.add(edges);
        });

        const grid = new THREE.GridHelper(18, 36, 0x713487, 0xa6a0ab);
        grid.position.set(0, -3.71, -0.35);
        grid.material.transparent = true;
        grid.material.opacity = 0.34;
        model.add(grid);

        const measureGeometry = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-3.35, -3.4, 0.5),
          new THREE.Vector3(-3.35, 3.45, 0.5),
          new THREE.Vector3(-3.55, 3.45, 0.5),
          new THREE.Vector3(-3.15, 3.45, 0.5),
          new THREE.Vector3(-3.35, 3.45, 0.5),
          new THREE.Vector3(-3.35, -3.4, 0.5),
          new THREE.Vector3(-3.55, -3.4, 0.5),
          new THREE.Vector3(-3.15, -3.4, 0.5),
        ]);
        const measureLine = new THREE.Line(
          measureGeometry,
          new THREE.LineDashedMaterial({
            color: 0x713487,
            dashSize: 0.12,
            gapSize: 0.09,
            transparent: true,
            opacity: 0.72,
          }),
        );
        measureLine.computeLineDistances();
        model.add(measureLine);

        scene.add(new THREE.HemisphereLight(0xffffff, 0x4d3b55, 2.4));

        const keyLight = new THREE.DirectionalLight(0xffffff, 4.2);
        keyLight.position.set(-4, 7, 8);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xc18ce0, 3.1);
        rimLight.position.set(5, 2, -3);
        scene.add(rimLight);

        const pointer = { x: 0, y: 0 };
        let scrollProgress = 0;
        let isVisible = true;
        const startTime = performance.now();

        const updateScrollProgress = () => {
          const rect = stage.getBoundingClientRect();
          const range = window.innerHeight + rect.height;
          scrollProgress = Math.min(
            1,
            Math.max(0, (window.innerHeight - rect.top) / range),
          );
        };

        const handlePointerMove = (event: PointerEvent) => {
          const rect = stage.getBoundingClientRect();
          pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
          pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        };

        const handlePointerLeave = () => {
          pointer.x = 0;
          pointer.y = 0;
        };

        const resize = () => {
          const width = Math.max(stage.clientWidth, 1);
          const height = Math.max(stage.clientHeight, 1);
          const isCompact = width < 720;
          const pixelRatio = Math.min(
            window.devicePixelRatio,
            isCompact ? 1.25 : 1.75,
          );

          renderer.setPixelRatio(pixelRatio);
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.position.z = isCompact ? 15.8 : 13.6;
          camera.updateProjectionMatrix();
        };

        const animate = (time: number) => {
          if (!isVisible) {
            return;
          }

          const intro = Math.min(1, Math.max(0, (time - startTime) / 1500));
          const easedIntro = easeOutCubic(intro);
          const scrollTurn = (scrollProgress - 0.35) * 0.6;

          leftPier.position.y =
            leftPier.userData.restY - (1 - easedIntro) * 2.6;
          rightPier.position.y =
            rightPier.userData.restY - (1 - easedIntro) * 3.1;
          arch.position.y = arch.userData.restY + (1 - easedIntro) * 3.2;
          keystone.position.y =
            keystone.userData.restY + (1 - easedIntro) * 4.2;

          model.rotation.y +=
            (-0.34 + pointer.x * 0.14 + scrollTurn - model.rotation.y) *
            0.045;
          model.rotation.x +=
            (-0.08 - pointer.y * 0.06 - model.rotation.x) * 0.045;
          model.position.y =
            -0.25 + Math.sin(time * 0.00045) * 0.055 + scrollProgress * 0.28;

          renderer.render(scene, camera);
        };

        const intersectionObserver = new IntersectionObserver(
          ([entry]) => {
            isVisible = entry.isIntersecting;
            renderer.setAnimationLoop(isVisible ? animate : null);
          },
          { rootMargin: "160px" },
        );
        intersectionObserver.observe(stage);

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(stage);
        stage.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
        stage.addEventListener("pointerleave", handlePointerLeave);
        window.addEventListener("scroll", updateScrollProgress, {
          passive: true,
        });

        resize();
        updateScrollProgress();
        renderer.setAnimationLoop(animate);
        setIsReady(true);

        removeListeners = () => {
          renderer.setAnimationLoop(null);
          intersectionObserver.disconnect();
          resizeObserver.disconnect();
          stage.removeEventListener("pointermove", handlePointerMove);
          stage.removeEventListener("pointerleave", handlePointerLeave);
          window.removeEventListener("scroll", updateScrollProgress);

          scene.traverse((object) => {
            if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
              object.geometry?.dispose();
              const materials = Array.isArray(object.material)
                ? object.material
                : [object.material];
              materials.forEach((material) => material.dispose());
            }
          });
          renderer.dispose();
          canvas.remove();
        };
      } catch {
        stage?.replaceChildren();
      }
    }

    void createScene();

    return () => {
      disposed = true;
      removeListeners();
    };
  }, []);

  return (
    <figure
      className={styles.frame}
      data-ready={isReady ? "true" : "false"}
    >
      <Image
        className={styles.fallback}
        src={fallback.src}
        alt={fallback.alt}
        width={fallback.width}
        height={fallback.height}
        preload
        sizes="(max-width: 767px) 100vw, 58vw"
      />

      <div className={styles.stage} ref={stageRef} aria-hidden="true" />

      <div className={styles.index} aria-hidden="true">
        <span>Studio tridimensionale</span>
        <strong>PORTALE / 01</strong>
      </div>

      <div className={styles.measure} aria-hidden="true">
        <span>6,85 m</span>
        <span>Materia · misura · trasformazione</span>
      </div>

      <figcaption className={styles.caption}>
        Portale concettuale tridimensionale ispirato al rilievo e al restauro.
      </figcaption>

      <p className={styles.hint} aria-hidden="true">
        Muovi il puntatore · scorri
      </p>
    </figure>
  );
}
