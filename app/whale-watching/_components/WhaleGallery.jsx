"use client";

import { useState } from "react";
import Image from "next/image";

const images = [
  {
    src: "/whale-watching/tour-hero.jpeg",
    title: "Encountering Giant Blue Whales",
    tag: "Mirissa Deep Sea",
    desc: "Mirissa is globally famous as one of the world's best locations to encounter majestic Blue Whales up close in their natural migration route.",
  },
  {
    src: "/whale-watching/tour-boat.jpeg",
    title: "Modern Double-Deck Passenger Cruiser",
    tag: "Safety & Comfort",
    desc: "Purpose-built tourist vessel equipped with observation decks, shaded seating, clean washrooms, and certified safety gear.",
  },
  {
    src: "/whale-watching/tour-dolphins.jpeg",
    title: "Playful Spinner Dolphin Pods",
    tag: "Wildlife Spectacle",
    desc: "Dozens of acrobatic spinner dolphins regularly accompany the boat, leaping and spinning through the crystal-clear morning waves.",
  },
  {
    src: "/whale-watching/tour-tail.jpeg",
    title: "Breath-taking Fluke Dive",
    tag: "Unforgettable Moment",
    desc: "Witness the iconic whale tail fluke raise into the air as the ocean giant begins its deep dive into the Sri Lankan trench.",
  },
];

export default function WhaleGallery() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = images[activeIdx];

  return (
    <div className="space-y-4">
      {/* Main Feature Image */}
      <div className="relative h-[360px] sm:h-[480px] md:h-[540px] w-full rounded-3xl overflow-hidden shadow-lg border border-border/50 group bg-[#0E0D0B]">
        <Image
          src={current.src}
          alt={current.title}
          fill
          priority
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/85 via-[#0E0D0B]/20 to-transparent pointer-events-none" />

        {/* Floating badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md text-white border border-white/20 font-sans">
            {current.tag}
          </span>
        </div>

        {/* Caption */}
        <div className="absolute bottom-5 left-5 right-5 z-10 text-white font-sans space-y-1">
          <h4 className="font-serif font-medium text-xl sm:text-2xl text-white">
            {current.title}
          </h4>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl font-light line-clamp-2">
            {current.desc}
          </p>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {images.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`relative h-20 sm:h-24 md:h-28 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
              activeIdx === idx
                ? "border-[#C4A87A] ring-2 ring-[#C4A87A]/30 scale-[1.02]"
                : "border-transparent opacity-70 hover:opacity-100 hover:border-white/50"
            }`}
          >
            <Image
              src={item.src}
              alt={item.title}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

