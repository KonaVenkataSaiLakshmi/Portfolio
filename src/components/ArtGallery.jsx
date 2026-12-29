import React, { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay, FiX } from "react-icons/fi";

const artworks = [
  {
    file: "moonlit-night",
    title: "Moonlit Night",
    medium: "Pair of paintings",
    alt: "Two paintings of a couple leaning together under a full moon and a shooting star",
  },
  {
    file: "lord-venkateswara",
    title: "Lord Venkateswara",
    medium: "Painting",
    alt: "Painting of Lord Venkateswara with a gold crown and flower garlands on a black background",
  },
  {
    file: "lion",
    title: "Lion",
    medium: "Pencil sketch",
    alt: "Pencil sketch of a lion's face in a spiral sketchbook",
  },
  {
    file: "graduation-portrait",
    title: "Graduation Portrait",
    medium: "Pencil sketch",
    alt: "Pencil sketch of a woman wearing a graduation cap and gown",
  },
  {
    file: "snowboarder",
    title: "Snowboarder",
    medium: "Pencil sketch",
    alt: "Pencil sketch of a snowboarder in front of mountains",
  },
];

const imageUrl = (artwork) => `${import.meta.env.BASE_URL}artworks/${artwork.file}.webp`;

const SLIDE_MS = 4500;
const SWIPE_PX = 40;
// The first artwork is repeated at the end, so the last one also slides left into it.
const slides = [...artworks, artworks[0]];
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const controlClass =
  "rounded-full border border-white/20 bg-black/70 p-2.5 text-white transition-colors hover:bg-blue-600";

export default function ArtGallery() {
  const dialogRef = useRef(null);
  const trackRef = useRef(null);
  const touchX = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [held, setHeld] = useState(false);
  const [viewing, setViewing] = useState(false);
  const current = index % artworks.length;

  // Move the track without animation, used to swap the repeated slide for the real one.
  const jumpTo = (position) => {
    const track = trackRef.current;
    track.style.transitionDuration = "0ms";
    track.style.transform = `translateX(-${position * 100}%)`;
    track.getBoundingClientRect();
    track.style.transitionDuration = "";
  };

  const goNext = () => {
    if (index === artworks.length) jumpTo(0);
    setIndex(current + 1);
  };

  const goPrevious = () => {
    if (current === 0) jumpTo(artworks.length);
    setIndex(current === 0 ? artworks.length - 1 : current - 1);
  };

  useEffect(() => {
    if (!playing || held || viewing) return undefined;
    const timer = setTimeout(goNext, SLIDE_MS);
    return () => clearTimeout(timer);
  });

  const endSwipe = (event) => {
    const distance = event.changedTouches[0].clientX - touchX.current;
    if (distance < -SWIPE_PX) goNext();
    if (distance > SWIPE_PX) goPrevious();
  };

  const [selected, setSelected] = useState(artworks[0]);

  const openArtwork = (artwork) => {
    setSelected(artwork);
    setViewing(true);
    dialogRef.current.showModal();
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-white">My Artwork</h3>
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="My Artwork"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={(event) => setHeld(event.target.matches(":focus-visible"))}
        onBlur={() => setHeld(false)}
        className="overflow-hidden rounded-xl border border-white/10 bg-white/5"
      >
        <div
          className="overflow-hidden bg-black"
          onTouchStart={(event) => {
            touchX.current = event.touches[0].clientX;
          }}
          onTouchEnd={endSwipe}
        >
          <ul
            ref={trackRef}
            className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((artwork, position) => (
              <li
                key={position}
                aria-hidden={position !== index}
                className="w-full shrink-0"
              >
                <button
                  type="button"
                  tabIndex={position === index ? 0 : -1}
                  onClick={() => openArtwork(artwork)}
                  className="block aspect-[4/3] w-full cursor-zoom-in -outline-offset-4"
                >
                  <img src={imageUrl(artwork)} alt={artwork.alt} className="h-full w-full object-contain" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-2 p-4">
          <div className="mr-auto min-w-0">
            <p className="text-sm font-bold text-white">{artworks[current].title}</p>
            <p className="text-xs text-gray-400">
              {artworks[current].medium} · {current + 1} of {artworks.length}
            </p>
          </div>
          <button type="button" onClick={goPrevious} aria-label="Previous artwork" className={controlClass}>
            <FiChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            className={controlClass}
          >
            {playing ? <FiPause size={18} aria-hidden="true" /> : <FiPlay size={18} aria-hidden="true" />}
          </button>
          <button type="button" onClick={goNext} aria-label="Next artwork" className={controlClass}>
            <FiChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* A click on the dialog element itself is a click on the area around the picture. */}
      <dialog
        ref={dialogRef}
        onClose={() => setViewing(false)}
        aria-label={selected.title}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="!m-auto max-w-[92vw] overflow-visible bg-transparent p-0 backdrop:bg-black/90"
      >
        <img
          src={imageUrl(selected)}
          alt={selected.alt}
          className="max-h-[80vh] max-w-full rounded-xl object-contain"
        />
        <p className="mt-3 text-center text-sm text-white">
          {selected.title}, {selected.medium.toLowerCase()}
        </p>
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          aria-label="Close artwork"
          className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/70 p-3 text-white transition-colors hover:bg-blue-600"
        >
          <FiX size={18} />
        </button>
      </dialog>
    </div>
  );
}
