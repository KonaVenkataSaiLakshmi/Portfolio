import React, { useEffect, useRef, useState } from "react";
import { motion as Motion, useScroll, useTransform, useSpring } from "framer-motion";
import { drawCroppedFrame } from "../utils/drawCroppedFrame";

const FrameScrollAnimation = ({ frameCount = 240 }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const renderRef = useRef(null);
  const images = useRef([]);
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [frameLoadFailed, setFrameLoadFailed] = useState(false);

  // 1. Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 2. Smooth Easing (Spring) for the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // 3. Transform Progress to Frame Index
  const frameIndex = useTransform(smoothProgress, [0, 0.9], [0, frameCount - 1]);

  // 4. Anti-Gravity 3D Effects
  const y = useTransform(smoothProgress, [0, 1], ["0%", "-10%"]);
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [0, 15, 0]);
  const rotateY = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0, -10, 10, 0]);
  const scale = useTransform(smoothProgress, [0, 0.8, 0.95], [1, 1.05, 1.2]);
  const z = useTransform(smoothProgress, [0, 1], [0, 100]);

  // Preloading Logic
  useEffect(() => {
    let settledCount = 0;
    let successfulCount = 0;
    let remainingFramesStarted = false;

    images.current = Array.from({ length: frameCount }, () => new Image());

    const loadFrame = (index) => {
      const img = images.current[index];
      const frameNumber = String(index + 1).padStart(3, "0");

      img.fetchPriority = index === 0 ? "high" : "low";
      img.onload = () => {
        settledCount += 1;
        successfulCount += 1;
        setFirstFrameReady(true);
        renderRef.current?.();
        if (index === 0) loadRemainingFrames();
      };

      img.onerror = () => {
        settledCount += 1;
        if (index === 0) loadRemainingFrames();
        if (settledCount === frameCount && successfulCount === 0) {
          setFrameLoadFailed(true);
        }
      };

      img.src = new URL(`../assets/image2/ezgif-frame-${frameNumber}.jpg`, import.meta.url).href;
    };

    const loadRemainingFrames = () => {
      if (remainingFramesStarted) return;
      remainingFramesStarted = true;
      for (let index = 1; index < frameCount; index += 1) loadFrame(index);
    };

    loadFrame(0);

    return () => {
      images.current.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [frameCount]);

  // Canvas Rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      if (!canvasRef.current || !images.current.length) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const frameIndexValue = Math.max(0, Math.min(Math.round(frameIndex.get()), frameCount - 1));
      let img = images.current[frameIndexValue];
      const isDrawable = (candidate) => candidate?.complete && candidate.naturalWidth > 0;

      if (!isDrawable(img)) {
        let closestDistance = Number.POSITIVE_INFINITY;
        images.current.forEach((candidate, candidateIndex) => {
          const distance = Math.abs(candidateIndex - frameIndexValue);
          if (isDrawable(candidate) && distance < closestDistance) {
            img = candidate;
            closestDistance = distance;
          }
        });
      }

      if (!isDrawable(img)) return;

      const canvasAspect = canvas.width / canvas.height;
      const imgAspect = img.width / img.height;
      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasAspect > imgAspect) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgAspect;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgAspect;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
      }

      drawCroppedFrame(ctx, img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };

    renderRef.current = render;
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const unsubscribe = frameIndex.on("change", render);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      unsubscribe();
      renderRef.current = null;
    };
  }, [frameCount, frameIndex]);

  // Final Scene Transitions
  const opacity = useTransform(smoothProgress, [0.85, 0.95], [1, 0]);
  const blur = useTransform(smoothProgress, [0.85, 0.95], ["blur(0px)", "blur(20px)"]);

  const textOverlayOpacity = useTransform(smoothProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);

  return (
    <div id="laptop-scene" ref={containerRef} className="relative h-[720vh] bg-[#020202]">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center perspective-2000">

        {!firstFrameReady && !frameLoadFailed && (
          <div role="status" className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#020202]">
            <div className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.5em] mb-4">
              Loading Laptop Frame...
            </div>
            <div className="w-1/4 h-[1px] bg-white/10 overflow-hidden">
               <Motion.div
                 className="h-full w-1/3 bg-blue-500"
                 animate={{ x: ["-100%", "300%"] }}
                 transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
               />
            </div>
          </div>
        )}

        {frameLoadFailed && (
          <div role="alert" className="absolute inset-0 z-50 flex items-center justify-center bg-[#020202] px-6 text-center font-mono text-xs text-red-300">
            Laptop animation frames could not be loaded.
          </div>
        )}

        <Motion.div
           style={{
             y,
             rotateX,
             rotateY,
             scale,
             z,
             opacity,
             filter: blur,
             transformStyle: "preserve-3d"
           }}
           className="relative w-full h-full overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover"
          />
        </Motion.div>

        <div className="absolute inset-0 pointer-events-none bg-radial-vignette opacity-40" />
      </div>

      {/* Transitional Text Overlay */}
      <Motion.div
        style={{ opacity: textOverlayOpacity }}
        className="absolute inset-x-0 top-[50%] -translate-y-1/2 flex flex-col items-center justify-center text-center pointer-events-none z-[60] px-6 max-w-4xl mx-auto"
      >
        <h3 className="text-white text-3xl md:text-5xl font-black uppercase tracking-tighter drop-shadow-2xl leading-[1.15]">
          Welcome to the place
          <br />
          where I build systems
          <br />
          that don't wake anyone at{" "}
          <span className="text-blue-500">3 AM</span>.
        </h3>

        <p className="text-white/50 text-sm md:text-base font-mono uppercase tracking-[0.25em] mt-6">
          Senior Software Engineer | Tech Blogger | Agentic AI | Distributed Systems
        </p>
      </Motion.div>
    </div>
  );
};

export default FrameScrollAnimation;