import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createFrameSequence } from '../utils/frameSequence';
import { profiles } from '../utils/profiles';

gsap.registerPlugin(ScrollTrigger);

const frameCount = 240;
const FRAME_WIDTH = 1280;
const FRAME_HEIGHT = 720;
const frameUrl = (index) => `${import.meta.env.BASE_URL}images/ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`;

export default function Hero() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    canvas.width = FRAME_WIDTH;
    canvas.height = FRAME_HEIGHT;

    // GSAP animates this value and the sequence shows the matching picture.
    const playhead = { frame: 0 };
    const sequence = createFrameSequence({
        count: frameCount,
        urlFor: frameUrl,
        draw: (picture) => ctx.drawImage(picture, 0, 0, canvas.width, canvas.height),
    });
    sequence.start();

    const bootTl = gsap.timeline({ delay: 0.5 });

    const nav = document.querySelector('nav');
    if (nav) {
        bootTl.fromTo(nav, { y: -50, opacity: 0, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0)', duration: 1, ease: "power2.out" }, 0.5);
    }

    const tlScroll = gsap.timeline({
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=4000",
            scrub: 1,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
        }
    });

    tlScroll.to(playhead, {
        frame: frameCount - 1,
        ease: "none",
        duration: 1,
        onUpdate: () => sequence.show(playhead.frame)
    }, 0);

    // Name, role and summary each appear at their own point in the scroll.
    const [name, role, summary] = textRef.current.children;
    [[name, 0.04], [role, 0.25], [summary, 0.55]].forEach(([line, at]) => {
        tlScroll.fromTo(line,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.08, ease: "none" },
            at
        );
    });
    tlScroll.fromTo('.portfolio-ui',
        { opacity: 1 },
        { opacity: 0, duration: 0.04, ease: "none" },
        0.96
    );

    return () => {
        bootTl.kill();
        tlScroll.scrollTrigger?.kill(true);
        tlScroll.kill();
        sequence.destroy();
    };
  }, []);

  return (
    <div id="hero-container" ref={containerRef} className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#020202] font-sans tracking-wide">

        {/* --- SOCIAL LINKS --- */}
        <ul aria-label="My profiles" className="portfolio-ui absolute bottom-3 left-1/2 z-[60] flex -translate-x-1/2 gap-1 md:landscape:bottom-16 xl:landscape:bottom-8 md:landscape:left-[5%] md:landscape:-ml-1.5 md:landscape:translate-x-0 md:landscape:gap-0 xl:landscape:-ml-3 xl:landscape:gap-1">
            {profiles.map((profile) => (
                <li key={profile.label}>
                    <a href={profile.url} target="_blank" rel="noreferrer" aria-label={profile.label} title={profile.label} className="block rounded-full p-3 text-gray-300 md:landscape:p-1.5 xl:landscape:p-3 transition-colors hover:bg-white/10 hover:text-white">
                        <profile.Icon size={20} aria-hidden="true" />
                    </a>
                </li>
            ))}
        </ul>

        {/* --- CANVAS --- */}
        {/* Landscape: the portrait sits to the right of the text. Portrait screens: it sits above the text. */}
        <canvas
            ref={canvasRef}
            className="absolute left-0 top-[8%] z-10 h-[56%] w-full object-cover md:landscape:top-0 md:landscape:h-full md:landscape:translate-x-[22%]"
        />
        <div className="absolute inset-x-0 top-[48%] z-[11] h-[17%] bg-gradient-to-b from-transparent to-[#020202] md:landscape:hidden" />

        {/* --- PORTFOLIO TEXT --- */}
        <div ref={textRef} className="portfolio-ui pointer-events-none absolute inset-x-0 top-[62%] z-[50] flex flex-col items-center px-6 text-center md:landscape:inset-y-0 md:landscape:right-auto md:landscape:w-[42%] md:landscape:items-start md:landscape:justify-center md:landscape:pl-[5%] md:landscape:pr-0 md:landscape:text-left">
            <div className="invisible mb-3 md:landscape:mb-5">
                <h1 className="font-sans text-[clamp(1.75rem,8vw,3.5rem)] font-bold uppercase leading-[1.1] tracking-[0.04em] text-white md:landscape:text-[clamp(1.75rem,3.8vw,4.5rem)]">
                    <span className="block whitespace-nowrap">KONA VENKATA</span>
                    <span className="block whitespace-nowrap">SAI LAKSHMI</span>
                </h1>
            </div>

            <div className="invisible relative inline-block max-w-full">
                <h2 className="pb-3 font-mono text-[clamp(0.55rem,2.6vw,1rem)] uppercase leading-relaxed tracking-normal text-cyan-400 md:landscape:text-[clamp(0.6rem,0.95vw,1.05rem)]">
                    Senior Software Engineer | Tech Blogger | Agentic AI
                </h2>
                <div className="absolute bottom-0 left-0 h-[1px] w-full bg-white/60"></div>
            </div>

            <div className="invisible mt-4 [@media(max-height:700px)_and_(orientation:portrait)]:mt-2 md:landscape:mt-6">
                <p className="max-w-sm text-balance text-sm leading-relaxed text-white/85 lg:text-base [@media(max-height:700px)_and_(orientation:portrait)]:text-[13px] [@media(max-height:700px)_and_(orientation:portrait)]:leading-snug">
                    I build enterprise agents the forward-deployed way: from business problem to governed AI workflows, with Java, Python, and distributed systems.
                </p>
            </div>
        </div>
    </div>
  );
}
