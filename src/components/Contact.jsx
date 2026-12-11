import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion as Motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiSend, FiActivity } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const formRef = useRef();
  const renderRef = useRef(null);
  
  const [loaded, setLoaded] = useState(false);

  const frameCount = 160;
  const imagesRef = useRef([]);
  const seqRef = useRef({ frame: 0 });

  const currentFrame = (index) => `${import.meta.env.BASE_URL}/image3/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

  // 1. Preload Sequence
  useEffect(() => {
    let loadedCount = 0;
    const settleFrame = () => {
      loadedCount++;
      if (loadedCount === frameCount) setLoaded(true);
    };

    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.onload = () => {
          settleFrame();
          if (Math.round(seqRef.current.frame) === i) renderRef.current?.();
        };
        img.onerror = settleFrame;
        imagesRef.current.push(img);
        img.src = currentFrame(i);
    }
  }, []);

  // 2. GSAP Scroll and Render Logic (Hero Sync)
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Responsive Canvas Size
    const resizeCanvas = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      render();
    };

    const render = () => {
      if (!canvas || !imagesRef.current.length) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      let frameIdx = Math.round(seqRef.current.frame);
      if (frameIdx >= frameCount) frameIdx = frameCount - 1;

      const img = imagesRef.current[frameIdx];
      if (img && img.complete && img.naturalWidth !== 0) {
        const scale = Math.max(
          canvas.width / img.width,
          canvas.height / img.height
        );
        const x = (canvas.width - img.width * scale) / 2;
        const y = (canvas.height - img.height * scale) / 2;
        
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    window.addEventListener("resize", resizeCanvas);
    renderRef.current = render;
    resizeCanvas();

    // Scroll Animation - Sync with Hero logic
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=4000",
        scrub: 1.2, // Smoother scrub
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      }
    });

    tl.to(seqRef.current, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      onUpdate: render
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      tl.scrollTrigger?.kill(true);
      tl.kill();
      renderRef.current = null;
    };
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        toast.success("TRANSMISSION_COMPLETE 🚀");
        formRef.current.reset();
      })
      .catch((err) => {
        console.log("EmailJS ERROR:", err);
        toast.error("CONNECTION_FAILURE ❌");
      });
  };

  return (
    <div
      ref={containerRef}
      id="contact"
      className="relative w-full min-h-screen scroll-mt-24 bg-[#020202] overflow-hidden flex items-center justify-center px-4 py-20 md:px-6 md:py-12 font-mono"
    >
      {/* 2. Cinematic Canvas Layer (Z-0) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* 3. Aesthetic Overlays (Z-10) */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-radial-vignette opacity-40" />
      <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.3)_100%)]" />

      {/* 4. Peripheral HUD Elements (Z-20) */}
      <AnimatePresence>
        {loaded && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-20 pointer-events-none p-10"
          >
            {/* Brackets */}
            <div className="absolute top-10 left-10 w-24 h-24 border-t border-l border-cyan-500/20" />
            <div className="absolute top-10 right-10 w-24 h-24 border-t border-r border-cyan-500/20" />
            <div className="absolute bottom-10 left-10 w-24 h-24 border-b border-l border-cyan-500/20" />
            <div className="absolute bottom-10 right-10 w-24 h-24 border-b border-r border-cyan-500/20" />

            {/* Static HUD Text */}
            <div className="absolute top-12 left-12 flex items-center space-x-3">
               <FiActivity className="text-cyan-400 text-xs animate-pulse" />
               <span className="text-cyan-400/40 text-[9px] tracking-[0.4em] uppercase font-bold">Signal_Stable</span>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      {/* 5. Central Contact UI (Z-50) */}
      <Motion.div
        initial={false}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative z-50 w-full max-w-4xl px-6 pointer-events-auto"
      >
            <div className="text-center mb-8">
              <h2 className="text-4xl sm:text-6xl md:text-9xl font-black text-white uppercase tracking-tighter leading-none">
              Get in<span className="text-cyan-500 block sm:inline"> Touch</span>
            </h2>
            </div>

            <form
              id="contact-form"
              ref={formRef}
              onSubmit={sendEmail}
              className="bg-black/40 backdrop-blur-md border border-white/30 p-6 sm:p-10 md:p-14 rounded-none shadow-[0_20px_50px_rgba(0,0,0,0.5)] space-y-8 md:space-y-10 group"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-cyan-500 block ml-1">NAME</label>
                  <input
                    name="name"
                    type="text"
                    placeholder="ENTER NAME"
                    required
                    className="w-full bg-white/5 border-b border-white/30 py-5 px-6 text-white text-[13px] outline-none focus:border-cyan-600 transition-all placeholder:text-white-500/40"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-cyan-500 block ml-1">EMAIL</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="ENTER EMAIL"
                    required
                    className="w-full bg-white/5 border-b border-white/30 py-5 px-6 text-white text-[13px] outline-none focus:border-cyan-600 transition-all placeholder:text-white-500/40"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-cyan-500 block ml-1">MESSAGE</label>
                <textarea
                  name="message"
                  placeholder="ENTER MESSAGE"
                  required
                  className="w-full bg-white/5 border-b border-white/30 py-5 px-6 text-white text-[13px] outline-none focus:border-cyan-600 transition-all min-h-[140px] resize-none placeholder:text-white-500/40"
                />
              </div>

              <div className="flex justify-center md:justify-end">
                <Motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(6, 182, 212, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="group flex items-center space-x-6 bg-cyan-600 text-black font-black text-[11px] uppercase tracking-[0.6em] px-24 py-6 shadow-2xl transition-all"
              >
                <span>SEND</span>
                <FiSend className="text-lg transition-transform group-hover:translate-x-1" />
              </Motion.button>
              </div>
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.2em] text-white/60 sm:text-xs">
              <span className="text-cyan-400">Connect directly</span>
              <a
                href="https://www.linkedin.com/in/kona-venkata-sai-lakshmi/"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/KonaVenkataSaiLakshmi"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                GitHub
              </a>
              <a
                href="https://www.instagram.com/decode_kvsl"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                Instagram
              </a>
              <a
                href="https://venkatasailakshmi7.medium.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                Medium
              </a>
            </div>
      </Motion.div>

      <ToastContainer
        position="bottom-right"
        toastClassName="bg-black border border-cyan-500/30 text-white font-mono text-[9px] rounded-none backdrop-blur-xl"
        progressClassName="bg-cyan-600"
      />
    </div>
  );
};

export default Contact;