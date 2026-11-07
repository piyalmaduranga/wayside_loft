"use client";

export default function ScooterLocationMap() {
  const googleMapsUrl =
    "https://www.google.com/maps/place/Wayside+Loft+Scooty+Rental/data=!4m2!3m1!1s0x0:0xfdcbf09839aa460c?sa=X&ved=1t:2428&ictx=111";

  return (
    <div className="bg-white rounded-3xl border border-border/60 overflow-hidden shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Info Left */}
        <div className="lg:col-span-5 p-8 sm:p-10 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4A87A] font-sans block">
              Pickup &amp; Service Hub
            </span>
            <h3 className="font-serif font-medium text-2xl sm:text-3xl text-[#1A1815]">
              Wayside Loft Scooty Rental Location
            </h3>
            <p className="text-xs sm:text-sm text-[#6C6760] font-sans font-light leading-relaxed">
              Conveniently based on tranquil Yatipila Road, just a 5-minute stroll from Mirissa Beach. Pick up your bike on site, or let us deliver it directly to your villa anywhere across the Mirissa area.
            </p>

            <div className="space-y-3 pt-2 font-sans text-xs">
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#FAF9F5] border border-border flex items-center justify-center shrink-0 text-[#C4A87A]">
                  📍
                </span>
                <div>
                  <span className="text-[#1A1815] font-semibold block">Address</span>
                  <span className="text-[#6C6760]">
                    Wayside Loft Scooty Rental, Yatipila Road, Mirissa 81740, Sri Lanka
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#FAF9F5] border border-border flex items-center justify-center shrink-0 text-[#C4A87A]">
                  ⏰
                </span>
                <div>
                  <span className="text-[#1A1815] font-semibold block">Operating Hours</span>
                  <span className="text-[#6C6760]">
                    Open Daily: 07:00 AM – 09:00 PM (Early sunrise pickups arranged via WhatsApp)
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#FAF9F5] border border-border flex items-center justify-center shrink-0 text-[#C4A87A]">
                  📞
                </span>
                <div>
                  <span className="text-[#1A1815] font-semibold block">Host &amp; Rental Contact</span>
                  <a
                    href="tel:+94760087674"
                    className="text-[#A8895E] hover:underline font-semibold"
                  >
                    +94 760 087 674
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-border/50">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 bg-[#0E0D0B] hover:bg-[#C4A87A] text-white font-sans text-xs font-bold uppercase tracking-wider rounded-full transition-colors duration-300 shadow-sm"
            >
              <span>Open in Google Maps / Directions</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        {/* Map Right */}
        <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[440px] bg-[#FAF9F5] border-t lg:border-t-0 lg:border-l border-border/60">
          <iframe
            title="Wayside Loft Scooty Rental Location Map"
            src="https://maps.google.com/maps?q=5.949552,80.458197&hl=en&z=15&output=embed"
            className="w-full h-full min-h-[360px] sm:min-h-[440px] border-0"
            loading="lazy"
            allowFullScreen
          />
          {/* Overlay Pill */}
          <div className="absolute top-4 right-4 z-10">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-white/95 text-[#1A1815] shadow-md border border-black/10 hover:bg-[#C4A87A] hover:text-white transition-all font-sans inline-flex items-center gap-1.5"
            >
              <span>View On Google Maps</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

