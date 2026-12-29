import React from "react";
import { FaGithub, FaInstagram, FaLinkedinIn, FaMedium, FaXTwitter } from "react-icons/fa6";
import { SiHuggingface } from "react-icons/si";

const profiles = [
  { icon: <FaLinkedinIn size={20} aria-hidden="true" />, label: "LinkedIn", url: "https://www.linkedin.com/in/kona-venkata-sai-lakshmi/" },
  { icon: <FaGithub size={20} aria-hidden="true" />, label: "GitHub", url: "https://github.com/KonaVenkataSaiLakshmi" },
  { icon: <SiHuggingface size={20} aria-hidden="true" />, label: "Hugging Face", url: "https://huggingface.co/KVSLSai" },
  { icon: <FaMedium size={20} aria-hidden="true" />, label: "Medium", url: "https://venkatasailakshmi7.medium.com/" },
  { icon: <FaXTwitter size={20} aria-hidden="true" />, label: "X", url: "https://x.com/LOGICAL_HACKER" },
  { icon: <FaInstagram size={20} aria-hidden="true" />, label: "Instagram", url: "https://www.instagram.com/decode_kvsl" },
];

export default function ProfileTiles() {
  return (
    <ul aria-label="My profiles" className="grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-6">
      {profiles.map(({ icon, label, url }) => (
        <li key={label}>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="flex h-full flex-col items-center justify-center gap-1 rounded-xl border border-white/15 bg-black/70 px-2 py-2 text-xs font-semibold text-gray-200 transition-colors hover:border-blue-400 hover:bg-blue-600 hover:text-white sm:gap-2 sm:py-3"
          >
            {icon}
            <span className="whitespace-nowrap">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
