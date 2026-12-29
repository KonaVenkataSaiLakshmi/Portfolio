import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function ScrollRobot() {
  const [isContactArea, setIsContactArea] = useState(false);
  const [hasReleased, setHasReleased] = useState(false);
  const [hasBubble, setHasBubble] = useState(true);
  const [isFlying, setIsFlying] = useState(false);
  const [isSmiling, setIsSmiling] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateContactVisibility = () => {
      const hideExplorer = ["contact", "footer"].some((id) => {
        const section = document.getElementById(id);
        if (!section) return false;

        const bounds = section.getBoundingClientRect();
        return bounds.top < window.innerHeight && bounds.bottom > 0;
      });

      setIsContactArea((current) => (current === hideExplorer ? current : hideExplorer));
    };

    window.addEventListener("scroll", updateContactVisibility, { passive: true });
    window.addEventListener("resize", updateContactVisibility);

    return () => {
      window.removeEventListener("scroll", updateContactVisibility);
      window.removeEventListener("resize", updateContactVisibility);
    };
  }, []);

  const handleClick = () => {
    if (!hasReleased) {
      setHasReleased(true);
      setIsSmiling(!prefersReducedMotion);
      if (prefersReducedMotion) {
        setHasBubble(false);
      } else {
        setIsFlying(true);
      }
      return;
    }

    if (!prefersReducedMotion) {
      setIsFlying((flying) => !flying);
    }
  };

  const flightClass = !prefersReducedMotion
    ? `explorer-flight ${hasReleased && !isFlying ? "explorer-flight--paused" : ""}`
    : "";
  const wingsPaused = prefersReducedMotion || (hasReleased && !isFlying);

  if (isContactArea) return null;

  return (
    <button
      type="button"
      aria-label={
        !hasReleased
          ? "Release butterfly from bubble"
          : prefersReducedMotion
            ? "Butterfly released; motion reduced"
            : isFlying
              ? "Pause butterfly flight"
              : "Resume butterfly flight"
      }
      aria-pressed={hasReleased && isFlying && !prefersReducedMotion}
      disabled={hasReleased && prefersReducedMotion}
      title={
        !hasReleased
          ? "Release butterfly"
          : prefersReducedMotion
            ? "Butterfly released"
            : isFlying
              ? "Pause butterfly flight"
              : "Resume butterfly flight"
      }
      onClick={handleClick}
      className={`fixed bottom-4 right-4 z-[70] hidden h-14 w-14 items-center justify-center rounded-full border-0 md:landscape:flex bg-transparent p-2 text-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${flightClass}`}
    >
      {hasBubble && (
        <span
          aria-hidden="true"
          className={`butterfly-bubble-shell ${hasReleased ? "butterfly-bubble-shell--bursting" : ""}`}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setHasBubble(false);
          }}
        />
      )}
      <svg viewBox="0 0 64 64" aria-hidden="true" className="relative z-10 h-12 w-12 flex-none">
        <defs>
          <linearGradient id="butterfly-wing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f9a8d4" />
            <stop offset="0.48" stopColor="#a78bfa" />
            <stop offset="1" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="butterfly-vein" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff7ed" stopOpacity="0.9" />
            <stop offset="1" stopColor="#c4b5fd" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="butterfly-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fef3c7" />
            <stop offset="0.5" stopColor="#f0abfc" />
            <stop offset="1" stopColor="#7dd3fc" />
          </linearGradient>
          <filter id="butterfly-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g
          className={`butterfly-wing butterfly-wing--left ${
            wingsPaused ? "butterfly-wing--paused" : ""
          }`}
          filter="url(#butterfly-glow)"
        >
          <path
            d="M31.5 29.5C26 20.1 18.1 9.7 11 11.1 4.5 12.4 6 22 13.3 26.2 6.8 29.4 6 37.2 11.7 40.1 7.1 46.2 12.1 52.6 18.6 49.8 25 47 29.5 39.4 32 33.2Z"
            fill="url(#butterfly-wing)"
            stroke="#f5d0fe"
            strokeOpacity="0.8"
            strokeWidth="0.8"
          />
          <path d="M29.5 31 12 16M28.8 32.5 11 36M28.5 34 17 47" fill="none" stroke="url(#butterfly-vein)" strokeWidth="0.8" />
          <circle cx="13" cy="25" r="2.1" fill="#fff7ed" fillOpacity="0.9" />
          <circle cx="17.5" cy="43" r="1.7" fill="#bae6fd" fillOpacity="0.9" />
        </g>
        <g transform="translate(64 0) scale(-1 1)">
          <g
            className={`butterfly-wing butterfly-wing--right ${
              wingsPaused ? "butterfly-wing--paused" : ""
            }`}
            filter="url(#butterfly-glow)"
          >
            <path
              d="M31.5 29.5C26 20.1 18.1 9.7 11 11.1 4.5 12.4 6 22 13.3 26.2 6.8 29.4 6 37.2 11.7 40.1 7.1 46.2 12.1 52.6 18.6 49.8 25 47 29.5 39.4 32 33.2Z"
              fill="url(#butterfly-wing)"
              stroke="#f5d0fe"
              strokeOpacity="0.8"
              strokeWidth="0.8"
            />
            <path d="M29.5 31 12 16M28.8 32.5 11 36M28.5 34 17 47" fill="none" stroke="url(#butterfly-vein)" strokeWidth="0.8" />
            <circle cx="13" cy="25" r="2.1" fill="#fff7ed" fillOpacity="0.9" />
            <circle cx="17.5" cy="43" r="1.7" fill="#bae6fd" fillOpacity="0.9" />
          </g>
        </g>
        <path
          d="M32 23.5c-2.8 5.6-2.9 14.8 0 20.8 2.9-6 2.8-15.2 0-20.8Z"
          fill="url(#butterfly-body)"
          filter="url(#butterfly-glow)"
        />
        <path d="M31 24c-1.8-5.2-5.1-8-8.8-9.5M33 24c1.8-5.2 5.1-8 8.8-9.5" fill="none" stroke="#f5d0fe" strokeLinecap="round" strokeWidth="1.2" />
        <circle cx="22" cy="14" r="1.2" fill="#f9a8d4" />
        <circle cx="42" cy="14" r="1.2" fill="#7dd3fc" />
        {isSmiling && (
          <g className="butterfly-smile">
            <circle cx="32" cy="23.5" r="7.6" fill="#fff7ed" stroke="#8b5cf6" strokeWidth="1.2" />
            <circle cx="29.2" cy="22.3" r="1.1" fill="#312e81" />
            <circle cx="34.8" cy="22.3" r="1.1" fill="#312e81" />
            <circle cx="27.2" cy="25.3" r="0.9" fill="#f9a8d4" fillOpacity="0.85" />
            <circle cx="36.8" cy="25.3" r="0.9" fill="#f9a8d4" fillOpacity="0.85" />
            <path d="M29 25.3Q32 29 35 25.3" fill="none" stroke="#312e81" strokeLinecap="round" strokeWidth="1.2" />
          </g>
        )}
      </svg>
      {isSmiling && (
        <span
          aria-hidden="true"
          className="butterfly-thought-bubble"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setIsSmiling(false);
          }}
        >
          <span className="butterfly-magic-text">
            Worth to Hire Her, buddy! I will walk with you.
          </span>
        </span>
      )}
    </button>
  );
}
