import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion as Motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { drawCroppedFrame } from "../utils/drawCroppedFrame";
import { createFrameSequence } from "../utils/frameSequence";
import { FiSend } from "react-icons/fi";
import ProfileTiles from "./ProfileTiles";

gsap.registerPlugin(ScrollTrigger);

const frameCount = 160;
const frameUrl = (index) =>
  `${import.meta.env.BASE_URL}image3/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;

const Contact = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const formRef = useRef();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !container) return undefined;

    const playhead = { frame: 0 };
    const sequence = createFrameSequence({
      count: frameCount,
      urlFor: frameUrl,
      draw: (picture) => {
        const scale = Math.max(canvas.width / picture.width, canvas.height / picture.height);
        const width = picture.width * scale;
        const height = picture.height * scale;
        drawCroppedFrame(ctx, picture, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      },
    });

    const resizeCanvas = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      sequence.redraw();
    };
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Load the sequence once the visitor scrolls past the opening, so it does not slow the hero.
    const startWhenPastOpening = () => {
      if (window.scrollY < window.innerHeight * 4) return;
      window.removeEventListener("scroll", startWhenPastOpening);
      sequence.start();
    };
    window.addEventListener("scroll", startWhenPastOpening, { passive: true });
    startWhenPastOpening();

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

    tl.to(playhead, {
      frame: frameCount - 1,
      ease: "none",
      onUpdate: () => sequence.show(playhead.frame)
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      tl.scrollTrigger?.kill(true);
      tl.kill();
      window.removeEventListener("scroll", startWhenPastOpening);
      sequence.destroy();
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
      className="relative w-full min-h-screen scroll-mt-24 bg-[#020202] overflow-hidden flex items-center justify-center px-4 py-20 md:px-6 md:py-12 font-sans"
    >
      {/* 2. Cinematic Canvas Layer (Z-0) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* 3. Aesthetic Overlays (Z-10) */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-radial-vignette opacity-40" />
      <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.3)_100%)]" />

      {/* 4. Central Contact UI (Z-50) */}
      <Motion.div
        initial={false}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative z-50 w-full max-w-4xl px-6 pointer-events-auto"
      >
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
              Get in<span className="text-blue-500"> Touch</span>
            </h2>
            </div>

            <form
              id="contact-form"
              ref={formRef}
              onSubmit={sendEmail}
              className="bg-black/70 backdrop-blur-md border border-white/15 p-6 sm:p-10 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-200">NAME</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="ENTER NAME"
                    required
                    className="w-full rounded-xl border border-white/20 bg-white/5 px-5 py-4 text-base text-white outline-none transition-colors focus:border-blue-400 focus:ring-1 focus:ring-blue-400 placeholder:text-gray-400"
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-200">EMAIL</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="ENTER EMAIL"
                    required
                    className="w-full rounded-xl border border-white/20 bg-white/5 px-5 py-4 text-base text-white outline-none transition-colors focus:border-blue-400 focus:ring-1 focus:ring-blue-400 placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-200">MESSAGE</label>
                <textarea
                  id="contact-message"
                    name="message"
                  placeholder="ENTER MESSAGE"
                  required
                  className="w-full rounded-xl border border-white/20 bg-white/5 px-5 py-4 text-base text-white outline-none transition-colors focus:border-blue-400 focus:ring-1 focus:ring-blue-400 min-h-[140px] resize-none placeholder:text-gray-400"
                />
              </div>

              <div className="flex justify-center md:justify-end">
                <Motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="group flex items-center justify-center gap-3 rounded-full bg-blue-600 px-12 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-blue-500"
              >
                <span>SEND</span>
                <FiSend className="text-lg transition-transform group-hover:translate-x-1" />
              </Motion.button>
              </div>
            </form>

            <div className="mt-6">
              <ProfileTiles />
            </div>
      </Motion.div>

      <ToastContainer
        position="bottom-right"
        toastClassName="bg-black border border-blue-500/30 text-white font-mono text-[9px] rounded-none backdrop-blur-xl"
        progressClassName="bg-blue-600"
      />
    </div>
  );
};

export default Contact;