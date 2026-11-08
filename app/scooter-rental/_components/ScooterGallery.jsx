"use client";

import { useState } from "react";
import Image from "next/image";

const images = [
  {
    src: "/scooter-rental/tourists-on-red-honda-dio.jpg",
    title: "Foreign Travelers on Red Honda Dio in Mirissa",
    tag: "Guest Experience",
    desc: "Happy international guests equipped with full safety helmets, backpacks, and brand new red Honda Dio scooter exploring Sri Lanka's south coast.",
  },
  {
    src: "/scooter-rental/wayside-honda-dio-red.webp",
    title: "Brand New Red Honda Dio 110cc Fleet",
    tag: "Wayside Loft Scooters",
    desc: "Our showroom-condition, brand-new red 110cc automatic Honda Dio scooters parked at Wayside Loft. Fully licensed, serviced, and meticulously maintained.",
  },
  {
    src: "/scooter-rental/honda-dio-scooter-dock.jpg",
    title: "Enjoy Your Ride Along Scenic Waterways",
    tag: "Smooth Performance",
    desc: "Red Honda Dio automatic scooter built for comfort, lightweight handling, and effortless coastal and nature cruises.",
  },
  {
    src: "/scooter-rental/honda-dio-lifestyle-beach.jpg",
    title: "Pack More Fun into Every Day",
    tag: "Coastal Freedom",
    desc: "Experience the joy and freedom of tropical Sri Lankan beach hopping with reliable, fuel-efficient 110cc automatic power.",
  },
];

export default function ScooterGallery() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = images[activeIdx];

  return (
    <div className="space-y-4">
      {/* Main Feature Image */}
      <div className="relative h-[360px] sm:h-[460px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-lg border border-border/50 group bg-[#0E0D0B]">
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

