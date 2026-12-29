import React from "react";
import { profiles } from "../utils/profiles";

export default function ProfileTiles() {
  return (
    <ul aria-label="My profiles" className="grid grid-cols-4 gap-2 md:grid-cols-7">
      {profiles.map((profile) => (
        <li key={profile.label}>
          <a
            href={profile.url}
            target="_blank"
            rel="noreferrer"
            className="flex h-full flex-col items-center justify-center gap-1 rounded-xl border border-white/15 bg-black/70 px-1 py-2 text-[11px] font-semibold text-gray-200 transition-colors hover:border-blue-400 hover:bg-blue-600 hover:text-white sm:gap-2 sm:py-3"
          >
            <profile.Icon size={20} aria-hidden="true" />
            <span className="text-center leading-tight sm:whitespace-nowrap">{profile.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
