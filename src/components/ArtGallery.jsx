import React, { useRef, useState } from "react";
import { FiX } from "react-icons/fi";

const artworks = [
  {
    file: "moonlit-night",
    title: "Moonlit Night",
    wide: true,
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

export default function ArtGallery() {
  const dialogRef = useRef(null);
  const [selected, setSelected] = useState(artworks[0]);

  const openArtwork = (artwork) => {
    setSelected(artwork);
    dialogRef.current.showModal();
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-white">My Artwork</h3>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {artworks.map((artwork) => (
          <li key={artwork.file} className={artwork.wide ? "col-span-2" : ""}>
            <button
              type="button"
              onClick={() => openArtwork(artwork)}
              className="group block w-full cursor-zoom-in text-left"
            >
              <span
                className={`block overflow-hidden rounded-xl border border-white/10 transition-colors group-hover:border-blue-500/60 ${
                  artwork.wide ? "aspect-[2.08/1]" : "aspect-square"
                }`}
              >
                <img
                  src={imageUrl(artwork)}
                  alt={artwork.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="mt-2 block text-xs font-bold text-white">{artwork.title}</span>
              <span className="block text-xs text-gray-400">{artwork.medium}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* A click on the dialog element itself is a click on the area around the picture. */}
      <dialog
        ref={dialogRef}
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
