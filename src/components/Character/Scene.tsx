import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading } = useLoading();

  useEffect(() => {
    const containerEl = canvasDiv.current;
    if (!containerEl) return;

    const rect = containerEl.getBoundingClientRect();
    const container = {
      width: rect.width || window.innerWidth,
      height: rect.height || window.innerHeight,
    };
    const aspect = container.width / container.height;
    const scene = sceneRef.current;
    const isLowEnd =
      (navigator.hardwareConcurrency || 8) <= 4 ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;
    const isMidRange = !isLowEnd &&
      ((navigator.hardwareConcurrency || 8) <= 8 ||
        ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      // Keep edge smoothing on phones and tablets unless the device reports
      // very limited CPU or memory.
      antialias: !isLowEnd,
      powerPreference: isLowEnd ? "low-power" : "high-performance",
    });
    const pixelRatioLimit = isLowEnd ? 1.15 : isMidRange ? 1.5 : 1.75;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, pixelRatioLimit)
    );
    renderer.setSize(container.width, container.height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    containerEl.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
    camera.position.z = 10;
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    camera.updateProjectionMatrix();

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer;
    let isDisposed = false;
    let isVisible = true;
    let rafId = 0;
    let lastFrameTime = 0;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let cleanupHover: (() => void) | undefined;

    const clock = new THREE.Clock();

    const light = setLighting(scene);
    const progress = setProgress((value) => setLoading(value));
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    const maxWaitTimer = setTimeout(() => {
      if (!isDisposed) {
        progress.clear();
      }
    }, 600);

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!isDisposed) {
          handleResize(renderer, camera, canvasDiv);
        }
      }, 150);
    };

    loadCharacter()
      .then((gltf) => {
        clearTimeout(maxWaitTimer);
        if (gltf && !isDisposed) {
          const animations = setAnimations(gltf);
          if (hoverDivRef.current) {
            cleanupHover = animations.hover(gltf, hoverDivRef.current);
          }
          mixer = animations.mixer;
          const loadedChar = gltf.scene;
          scene.add(loadedChar);
          headBone = loadedChar.getObjectByName("spine006") || null;
          screenLight = loadedChar.getObjectByName("screenlight") || null;
          progress.loaded().then(() => {
            if (isDisposed) return;
            setTimeout(() => {
              if (isDisposed) return;
              light.turnOnLights();
              animations.startIntro();
            }, 250);
          });
          window.addEventListener("resize", onResize);
        }
      })
      .catch(() => {
        clearTimeout(maxWaitTimer);
        if (!isDisposed) {
          progress.clear();
        }
      });

    let mouse = { x: 0, y: 0 },
      interpolation = { x: 0.1, y: 0.2 };

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => (mouse = { x, y }));
    };

    let touchTimer: ReturnType<typeof setTimeout> | undefined;
    const onTouchMove = (e: TouchEvent) => {
      handleTouchMove(e, (x, y) => (mouse = { x, y }));
    };
    const landingDiv = document.getElementById("landingDiv");
    const onTouchStart = () => {
      clearTimeout(touchTimer);
      touchTimer = setTimeout(() => {
        landingDiv?.addEventListener("touchmove", onTouchMove, {
          passive: true,
        });
      }, 200);
    };
    const onTouchEnd = () => {
      clearTimeout(touchTimer);
      landingDiv?.removeEventListener("touchmove", onTouchMove);
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarse) {
      document.addEventListener("mousemove", onMouseMove, { passive: true });
    }
    if (landingDiv) {
      landingDiv.addEventListener("touchstart", onTouchStart, {
        passive: true,
      });
      landingDiv.addEventListener("touchend", onTouchEnd, { passive: true });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          clock.getDelta();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(containerEl);

    const animate = () => {
      if (isDisposed) return;
      rafId = requestAnimationFrame(animate);
      if (document.hidden || !isVisible) {
        return;
      }
      if (isLowEnd || window.innerWidth <= 1024) {
        const targetFps = isLowEnd ? 24 : 30;
        const now = performance.now();
        if (now - lastFrameTime < 1000 / targetFps) return;
        lastFrameTime = now;
      }
      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        light.setPointLight(screenLight);
      }
      const delta = Math.min(clock.getDelta(), 0.05);
      if (mixer) {
        mixer.update(delta);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      progress.cancel();
      clearTimeout(maxWaitTimer);
      clearTimeout(touchTimer);
      clearTimeout(resizeTimer);
      observer.disconnect();
      cleanupHover?.();
      scene.clear();
      renderer.dispose();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mousemove", onMouseMove);
      if (renderer.domElement.parentNode === containerEl) {
        containerEl.removeChild(renderer.domElement);
      }
      if (landingDiv) {
        landingDiv.removeEventListener("touchstart", onTouchStart);
        landingDiv.removeEventListener("touchmove", onTouchMove);
        landingDiv.removeEventListener("touchend", onTouchEnd);
      }
    };
  }, [setLoading]);

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;
