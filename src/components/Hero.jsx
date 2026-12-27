import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const nameWrapperRef = useRef(null);
  const roleWrapperRef = useRef(null);
  const subtitleWrapperRef = useRef(null);
  const renderRef = useRef(null);

  const frameCount = 240;
  const currentFrame = (index) => `${import.meta.env.BASE_URL}/images/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

  const imagesRef = useRef([]);
  // We use an object to track the frame so GSAP can animate the value smoothly
  const seqRef = useRef({ frame: 0 });

  useEffect(() => {
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        img.onload = () => {
            if (Math.round(seqRef.current.frame) === i) renderRef.current?.();
        };
        imagesRef.current.push(img);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 1920;
    canvas.height = 1080;

    const render = () => {
        if (!canvasRef.current || !imagesRef.current.length) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const frameIdx = Math.max(0, Math.min(Math.round(seqRef.current.frame), frameCount - 1));

        const img = imagesRef.current[frameIdx];
        if (img && img.complete && img.naturalHeight !== 0) {
            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width - img.width * scale) / 2;
            const y = (canvas.height - img.height * scale) / 2;
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        }

    };

    renderRef.current = render;
    render();

    const bootTl = gsap.timeline({ delay: 0.5 });

    bootTl.fromTo('.noise-overlay', { opacity: 0 }, { opacity: 0.15, duration: 1, ease: "none" }, 0);
    bootTl.fromTo('.center-glow', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.5, ease: "power1.inOut" }, 0.2);

    const nav = document.querySelector('nav');
    if (nav) {
        bootTl.fromTo(nav, { y: -50, opacity: 0, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0)', duration: 1, ease: "power2.out" }, 0.5);
    }

    bootTl.fromTo('.hud-element', { opacity: 0 }, { opacity: 1, duration: 0.1, stagger: 0.1, ease: "none" }, 1.2);

    const tlScroll = gsap.timeline({
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=4000",
            scrub: 0.5,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
        }
    });

    tlScroll.to(seqRef.current, {
        frame: frameCount - 1,
        snap: "frame",
        ease: "none",
        duration: 1,
        onUpdate: render
    }, 0);

    tlScroll.fromTo(nameWrapperRef.current,
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.1, ease: "none" },
          0.04
    );
    tlScroll.fromTo(roleWrapperRef.current,
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.08, ease: "none" },
        0.25
    );
    tlScroll.fromTo(subtitleWrapperRef.current,
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.08, ease: "none" },
        0.55
    );
    tlScroll.fromTo('.portfolio-ui',
        { opacity: 1, filter: "blur(0px)" },
        { opacity: 0, filter: "blur(5px)", duration: 0.04, ease: "none" },
        0.96
    );

    return () => {
        bootTl.kill();
        tlScroll.scrollTrigger?.kill(true);
        tlScroll.kill();
        renderRef.current = null;
    };
  }, []);

  return (
    <div id="hero-container" ref={containerRef} className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#020202] font-sans tracking-wide">

        {/* --- BACKGROUND EFFECTS --- */}
        {/* Subtle grid lines */}
        <div className="portfolio-ui absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        {/* Static noise grain */}
        <div className="portfolio-ui noise-overlay absolute inset-0 z-0 pointer-events-none mix-blend-overlay opacity-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
        {/* Center Subdued Blue Glow */}
        <div className="portfolio-ui center-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none opacity-0 mix-blend-screen z-[1]"></div>

        {/* --- HUD ELEMENTS --- */}
        <div className="portfolio-ui absolute top-28 left-8 z-[60] hidden font-mono text-[10px] text-blue-400 tracking-widest flex-col space-y-1.5 pointer-events-none md:top-32 md:left-12 md:flex">
            <span className="hud-element opacity-0">&gt; SYSTEM ONLINE</span>
            <span className="hud-element opacity-0">&gt; INITIALIZING PORTFOLIO v2.0</span>
            {/* <span className="hud-element opacity-0">&gt; NEURAL LINK ESTABLISHED</span> */}
        </div>
        <div className="portfolio-ui absolute bottom-12 right-8 md:bottom-12 md:right-12 z-[60] font-mono text-[10px] text-gray-600 tracking-widest text-right flex flex-col space-y-1.5 pointer-events-none">
            <span className="hud-element opacity-0"></span>
            <span className="hud-element opacity-0"></span>
        </div>

        {/* --- SOCIAL LINKS --- */}
        <div className="portfolio-ui absolute bottom-12 left-8 md:left-12 z-[60] flex flex-col space-y-5">
            <a href="https://github.com/KonaVenkataSaiLakshmi" target="_blank" rel="noreferrer" className="social-icon text-gray-500 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all">
                {/* GitHub */}
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/kona-venkata-sai-lakshmi/" target="_blank" rel="noreferrer" className="social-icon text-gray-500 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all">
                {/* LinkedIn */}
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
        </div>

        {/* --- CANVAS --- */}
        <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full object-cover z-10"
        />

        {/* --- PORTFOLIO TEXT OVERLAY --- */}
        <div className="portfolio-ui absolute inset-0 z-[50] pointer-events-none flex flex-col md:flex-row justify-center md:justify-between items-center gap-8 md:gap-0 px-6 pt-28 pb-28 md:px-[12%] md:py-0 lg:px-[14%]">
            <div className="w-full md:w-[55%] flex flex-col items-center md:items-start text-center md:text-left">
                <div ref={nameWrapperRef} className="invisible mb-4 opacity-0">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-white tracking-[0.06em] md:tracking-[0.08em] uppercase leading-[1.1]" style={{ textShadow: "0 0 20px rgba(0,0,0,0.75)" }}>
                        <span className="block whitespace-nowrap">KONA VENKATA</span>
                        <span className="block whitespace-nowrap">SAI LAKSHMI</span>
                    </h1>
                </div>

                <div ref={roleWrapperRef} className="relative inline-block max-w-full opacity-0">
                    <h2 className="text-[10px] sm:text-xs md:text-sm lg:text-base font-mono text-cyan-400 tracking-[0.06em] uppercase leading-relaxed pb-2">
                        Senior Software Engineer | Tech Blogger | Agentic AI
                    </h2>
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/60"></div>
                </div>
            </div>

            <div className="w-full md:w-[35%] flex flex-col items-center md:items-start text-center md:text-left md:pl-8">
                <div ref={subtitleWrapperRef} className="opacity-0">
                    <p className="max-w-sm text-white/85 text-sm lg:text-base font-light tracking-wide leading-relaxed drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                        Building governed AI workflows and resilient enterprise platforms with Java, Python, and distributed systems.
                    </p>
                </div>
            </div>
        </div>
    </div>
  );
}
