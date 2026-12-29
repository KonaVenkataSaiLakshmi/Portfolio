import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiBriefcase } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const attRef = useRef(null);
  const ibmRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      // 1. Header Animation
      tl.fromTo(headerRef.current.children, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.4, ease: "none", stagger: 0.1 }
      );

      // 2. Experience Cards Slide
      tl.fromTo([attRef.current, ibmRef.current], 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 0.5, ease: "none", stagger: 0.15 },
        "-=0.3"
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="services" 
      ref={containerRef}
      className="relative px-6 py-16 md:py-24 md:px-12 lg:px-24 bg-[#000] text-white overflow-hidden scroll-mt-24"
    >
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
      {/* Noise Texture */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {/* Header */}
      <div ref={headerRef} className="max-w-7xl mx-auto text-center mb-10 md:mb-12 relative z-10">
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
          Experience<span className="text-blue-500">.</span>
        </h2>
        <p className="max-w-3xl mx-auto text-balance text-base leading-relaxed text-gray-400">
          Six years of engineering experience across enterprise AI, cloud-native platforms, distributed systems, and legacy modernization.
        </p>
      </div>

      {/* Experience Cards Container: stacks on mobile, side-by-side from lg breakpoint up */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-5 lg:gap-8 relative z-10">

        {/* AT&T Card */}
        <div ref={attRef} className="w-full lg:w-1/2 relative">
          <div className="h-full p-6 md:p-10 bg-white/5 border border-white/10 rounded-[2rem] transition-colors hover:border-blue-500/50 group overflow-hidden">
            
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-500/5 blur-[80px] group-hover:bg-blue-500/10 transition-all duration-1000" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 shrink-0">
                  <FiBriefcase size={22} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight">AT&T</h3>
                  <span className="mt-1 block text-sm uppercase tabular-nums text-gray-400">Sep 2025 - Oct 2026</span>
                </div>
              </div>

              <div className="mb-3">
                <div>
                  <span className="text-lg font-semibold text-blue-300">Software Engineer</span>
                </div>
              </div>

              <p className="max-w-[65ch] text-base leading-relaxed text-gray-300">
                Designed AT&T's <span className="text-white font-medium">LangGraph-based agentic AI workflows</span>,
                integrating schema-grounded NL-to-SQL, MCP tools, RBAC, and human approvals. Also delivered Databricks
                CDC pipelines across 60+ tables and Java/Spring Boot services with Kafka and Redis.
              </p>
            </div>
          </div>
        </div>

        {/* IBM Card */}
        <div ref={ibmRef} className="w-full lg:w-1/2 relative">
          <div className="h-full p-6 md:p-10 bg-white/5 border border-white/10 rounded-[2rem] transition-colors hover:border-blue-500/50 group overflow-hidden">
            
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-500/5 blur-[80px] group-hover:bg-blue-500/10 transition-all duration-1000" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 shrink-0">
                  <FiBriefcase size={22} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight">IBM</h3>
                  <span className="mt-1 block text-sm uppercase tabular-nums text-gray-400">FEB 2021 - AUG 2025</span>
                </div>
              </div>

              <div className="mb-3">
                <div>
                  <span className="text-lg font-semibold text-blue-300">Cloud Full Stack Developer</span>
                </div>
              </div>

              <p className="max-w-[65ch] text-base leading-relaxed text-gray-300">
                Led the modernization of 30 DSM transaction types from CORBA to REST, and delivered MQ-backed workflow
                services using <span className="text-white font-medium">Java, Spring Boot, RabbitMQ/IBM MQ, Oracle,
                Sybase, and Kafka</span>. Began hands-on GenAI engineering in February 2023, applying LLM-assisted
                analysis to code understanding and security workflows.
              </p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
