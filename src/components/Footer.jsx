import React, { useState, useEffect } from 'react';
import { motion as Motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiInstagram, FiCpu, FiShield, FiActivity, FiArrowUpRight } from 'react-icons/fi';
import { FaMedium, FaXTwitter } from 'react-icons/fa6';
import { SiHuggingface } from 'react-icons/si';

const Footer = () => {
  const [systemTime, setSystemTime] = useState('');

  // Mouse tracking for radial glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);

    const timer = setInterval(() => {
      const now = new Date();
      setSystemTime(now.toLocaleTimeString('en-US', { hour12: false }));
    }, 1000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(timer);
    };
  }, []);

  const socialLinks = [
    { icon: <FiGithub />, label: 'GITHUB', url: 'https://github.com/kona-venkata-sai-lakshmi', color: 'hover:text-red-500' },
    { icon: <SiHuggingface />, label: 'HUGGING FACE', url: 'https://huggingface.co/KVSLSai', color: 'hover:text-yellow-400' },
    { icon: <FaMedium />, label: 'MEDIUM', url: 'https://venkatasailakshmi7.medium.com/', color: 'hover:text-white' },
    { icon: <FaXTwitter />, label: 'TWITTER', url: 'https://x.com/LOGICAL_HACKER', color: 'hover:text-blue-400' },
    { icon: <FiLinkedin />, label: 'LINKEDIN', url: 'https://www.linkedin.com/in/kona-venkata-sai-lakshmi', color: 'hover:text-blue-500' },
    { icon: <FiInstagram />, label: 'INSTAGRAM', url: 'https://www.instagram.com/decode_kvsl', color: 'hover:text-violet-500' },
  ];

  return (
    <footer id="footer" className="relative w-full scroll-mt-24 bg-[#050505] overflow-hidden pt-10 pb-6 font-sans selection:bg-red-500/30">

      {/* --- BACKGROUND FX --- */}
      {/* Radial Glow following cursor */}
      <Motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-screen"
        style={{
          background: `radial-gradient(circle at ${springX}px ${springY}px, rgba(59, 130, 246, 0.15) 0%, transparent 40%)`,
        }}
      />

      {/* Digital Grid Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
           style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
      </div>

      {/* Pulsing Light Blobs */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full animate-pulse delay-700 pointer-events-none" />

      {/* --- TOP DIVIDER (Animated Beam) --- */}
      <div className="relative w-full h-[1px] bg-white/5 mb-12 overflow-hidden">
        <Motion.div
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 w-[200px] h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_15px_rgba(6,182,212,0.5)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">

          {/* Section 1: Brand/Core */}
          <div
            className="space-y-6"
          >
            <div className="flex items-center space-x-3 group cursor-pointer">
              {/* <div className="w-10 h-10 bg-blue-600/10 border border-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-500">
                <FiCpu className="text-blue-500 text-xl group-hover:text-white transition-colors" />
              </div> */}
              <h3 className="text-2xl font-black text-white tracking-tighter uppercase italic">
                K V<span className="text-blue-600">S L</span>
              </h3>
            </div>
            <p className="text-gray-400 text-xs leading-relaxed uppercase tracking-wide font-light">
              Building agentic AI workflows and resilient enterprise platforms with measurable impact.
            </p>
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulseShadow"></span>
              <span className="text-xs text-gray-400 font-mono tracking-wide uppercase">System Status: Online</span>
            </div>
          </div>

          {/* Section 2: Navigation Hub */}
          <div
            className="space-y-6"
          >
            {/* <h4 className="text-xs font-mono font-bold text-blue-400 tracking-wide uppercase">Control_Center</h4> */}
            <ul className="space-y-4">
              {[
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Experience', href: '#services' },
                { label: 'Impact & Awards', href: '#achievements' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="group flex items-center text-xs text-gray-400 hover:text-white transition-all tracking-wide">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-blue-500 mr-0 group-hover:mr-3 transition-all duration-300"></span>
                    {item.label.toUpperCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Tech Stack Info */}
          <div
            className="space-y-6"
          >
            <h4 className="text-xs font-mono font-bold text-blue-400 tracking-wide uppercase">Engineering_Stack</h4>
            <div className="flex flex-wrap gap-2">
              {['LangGraph', 'MCP', 'Java', 'Python', 'Kafka', 'Databricks', 'Azure', 'Redis'].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400 tracking-wide hover:border-blue-500/30 hover:text-blue-400 transition-colors cursor-default">
                  {tech.toUpperCase()}
                </span>
              ))}
            </div>
            <div className="pt-4 space-y-2">
              <div className="flex items-center space-x-2 text-xs text-gray-400 tracking-wide uppercase">
                <FiShield className="text-blue-400" />
                <span>Governed AI & Enterprise Identity</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-400 tracking-wide uppercase">
                <FiActivity className="text-blue-400" />
                <span>6 Years - IBM & AT&T</span>
              </div>
            </div>
          </div>

          {/* Section 4: Social Comms */}
          <div
            className="space-y-6"
          >
            <h4 className="text-xs font-mono font-bold text-blue-400 tracking-wide uppercase">Links</h4>
            <div className="grid w-fit grid-cols-3 gap-4">
              {socialLinks.map((social) => (
                <Motion.a
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className={`relative w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl text-xl text-gray-400 ${social.color} transition-all duration-300 group`}
                >
                  <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 blur-xl transition-all" />
                  <div className="absolute inset-0 border border-blue-500/0 group-hover:border-blue-500/40 rounded-xl opacity-0 group-hover:opacity-100 transition-all scale-110 group-hover:scale-100" />
                  {social.icon}

                  {/* Tooltip */}
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none tracking-wide font-bold">
                    {social.label}
                  </span>
                </Motion.a>
              ))}
            </div>
            {/* <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-800 text-black font-black text-xs uppercase tracking-[0.5em] rounded-xl shadow-[0_10px_30px_rgba(6,182,212,0.2)] flex items-center justify-center space-x-3 group overflow-hidden relative"
            >
              <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[100%] transition-all duration-1000" />
              <span>Initiate Transmission</span>
              <FiArrowUpRight className="text-lg group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.button> */}
          </div>
        </div>

        {/* --- BOTTOM SECTION --- */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-end">
             <div className="text-xs text-gray-400 tracking-wide font-mono uppercase mb-1">
                Local_Time: {systemTime}
             </div>
          </div>
        </div>
      </div>

      {/* Futuristic Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
           style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 4px)' }}>
      </div>

    </footer>
  );
};

export default Footer;
