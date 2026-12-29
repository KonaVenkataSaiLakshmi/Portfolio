import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#services' },
  { name: 'Impact & Awards', href: '#achievements' },
  { name: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track which section is currently in view and sync activeLink to it
  useEffect(() => {
    const NAV_OFFSET = 120; // roughly navbar height + buffer, in px
    const root = document.getElementById('root');
    let sectionEntries = [];
    let sectionObserver;

    const handleActiveSection = () => {
      sectionEntries = navLinks
        .filter((link) => link.href !== '#')
        .map((link) => ({
          name: link.name,
          el: document.querySelector(link.href),
        }))
        .filter((entry) => entry.el);

      if (sectionEntries.length === 0) return;

      // Measure on screen: offsetTop is 0 for Contact, which GSAP wraps in a pin spacer.
      const isPast = (entry) => entry.el.getBoundingClientRect().top <= NAV_OFFSET;

      // Before the first section, stay on Home
      if (!isPast(sectionEntries[0])) {
        setActiveLink('Home');
        return;
      }

      // Find the last section whose top has been scrolled past
      let current = sectionEntries[0];
      for (const entry of sectionEntries) {
        if (isPast(entry)) {
          current = entry;
        }
      }
      setActiveLink(current.name);

      if (sectionEntries.length === navLinks.length - 1) {
        sectionObserver?.disconnect();
      }
    };

    sectionObserver = new MutationObserver(handleActiveSection);
    if (root) sectionObserver.observe(root, { childList: true, subtree: true });
    handleActiveSection();
    window.addEventListener('scroll', handleActiveSection);
    window.addEventListener('resize', handleActiveSection);

    return () => {
      sectionObserver.disconnect();
      window.removeEventListener('scroll', handleActiveSection);
      window.removeEventListener('resize', handleActiveSection);
    };
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[200] transition-[padding,background-color] duration-500 ease-in-out border-b ${
          isScrolled
            ? 'py-3 bg-black/95 border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'py-6 bg-black/90 border-white/10 shadow-[0_6px_24px_rgba(0,0,0,0.35)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center h-12">
          
          {/* Logo & System Status */}
          <a
            href="#hero-container"
            aria-label="Kona Venkata Sai Lakshmi — home"
            className="flex min-w-0 items-center gap-2.5 group xl:shrink-0"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.jpeg`}
              alt=""
              className="h-8 w-8 flex-none rounded-full border border-white/20 object-cover sm:h-9 sm:w-9"
            />
            <div className="flex min-w-0 flex-col">
                <span className="whitespace-nowrap text-xs font-black uppercase leading-none tracking-[0.12em] text-white sm:text-xl sm:tracking-[0.2em]">
                    KONA VENKATA SAI LAKSHMI<span className="text-blue-500 animate-pulse ml-0.5">.</span>
                </span>
                <span className="mt-1 font-mono text-[7px] uppercase tracking-[0.08em] text-blue-300/90 sm:text-[8px] sm:tracking-[0.3em]">Senior Software Engineer · Tech Blogger · Agentic AI</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex shrink-0 items-center space-x-6">
            <ul className="flex space-x-5 items-center">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setActiveLink(link.name)}
                    className={`relative text-[10px] font-bold uppercase tracking-[0.22em] transition-all duration-300 pb-1 group ${
                      activeLink === link.name ? 'text-white' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {/* Robotic Underline */}
                    <span
                      className={`absolute left-0 bottom-0 h-[1px] bg-blue-500 transition-all duration-300 origin-left ${
                        activeLink === link.name ? 'w-full scale-x-100 opacity-100' : 'w-full scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                      }`}
                    ></span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Action Group */}
            <div className="flex h-auto items-center space-x-6 border-l border-white/10 pl-10">
                {/* Theme Toggle */}
                {/* <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="text-white/40 hover:text-white hover:scale-110 active:scale-95 transition-all duration-300 group"
                >
                  {isDarkMode ? <FiSun size={14} className="group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" /> : <FiMoon size={14} />}
                </button> */}

                <a
                  href="#contact-form"
                  onClick={() => setActiveLink("Contact")}
                  className="rounded-sm border border-white/20 px-5 py-2 font-mono text-[9px] uppercase tracking-[0.3em] text-white transition-all duration-500 hover:bg-white hover:text-black"
                >
                    Hire Me
                </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden text-white/90 hover:text-white transition-colors z-[110]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black z-[90] flex flex-col items-center justify-center transition-all duration-500 ease-in-out xl:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-full'
        }`}
      >
        {/* BG Grid for Mobile */}
        <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <ul className="relative z-10 flex flex-col space-y-10 text-center">
          {navLinks.map((link, index) => (
            <li 
              key={link.name} 
              className={`transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <a
                href={link.href}
                onClick={() => {
                  setActiveLink(link.name);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-sm tracking-[0.4em] uppercase font-mono transition-all duration-300 ${
                  activeLink === link.name ? 'text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]' : 'text-white/75 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li className={`pt-6 transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${navLinks.length * 100}ms` }}>
            <a
              href="#contact-form"
              onClick={() => {
                setActiveLink("Contact");
                setIsMobileMenuOpen(false);
              }}
              className="inline-block rounded-sm border border-white/20 px-12 py-3 font-mono text-[10px] uppercase tracking-[0.4em] text-white transition-all hover:bg-white hover:text-black"
            >
                Hire Me
            </a>
          </li>
        </ul>
        
        {/* Mobile HUD label */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 font-mono text-[8px] text-gray-700 tracking-[0.5em] uppercase">Navigation_Module_Active</div>
      </div>
    </>
  );
}
