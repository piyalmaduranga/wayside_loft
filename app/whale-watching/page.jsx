import Image from "next/image";
import WhaleWatchingBookingForm from "./_components/WhaleWatchingBookingForm";
import WhaleGallery from "./_components/WhaleGallery";

export const metadata = {
  title: "Dolphin & Whale Watching Mirissa Tour | Wayside Loft Guest House",
  description:
    "Book the top-rated Mirissa whale and dolphin watching boat tour. Spot Blue Whales, Sperm Whales & Dolphins from Mirissa Harbour. Online partner rates from $48 with instant WhatsApp booking.",
  openGraph: {
    title: "Dolphin & Whale Watching Mirissa Tour | Wayside Loft",
    description:
      "Witness Blue Whales and playful dolphins off Mirissa coast. Award-winning passenger boat, fresh breakfast included, 95% sightings rate. Direct WhatsApp booking.",
    images: [
      {
        url: "/whale-watching/tour-hero.jpeg",
        width: 1200,
        height: 630,
        alt: "Whale Watching Boat Tour Mirissa",
      },
    ],
  },
};

export default function WhaleWatchingPage() {
  const directWhatsAppMsg = `Hi Wayside Loft, I would like to inquire about the Dolphin & Whale Watching Mirissa boat tour. Could you please share boat availability and pickup details?`;
  const directWhatsAppUrl = `https://wa.me/94760087674?text=${encodeURIComponent(directWhatsAppMsg)}`;

  const inclusions = [
    { title: "Fresh Breakfast Onboard", desc: "Sandwiches, boiled egg, cake/pastries served fresh while sailing.", icon: "🥪" },
    { title: "Tropical Fruit Platter", desc: "Seasonal Sri Lankan papaya, pineapple, and sweet bananas.", icon: "🍍" },
    { title: "Bottled Mineral Water", desc: "Chilled bottled drinking water provided throughout the cruise.", icon: "💧" },
    { title: "Sea Sickness Prevention", desc: "Complimentary motion sickness tablets (Avomine) available before departure.", icon: "💊" },
    { title: "Certified Safety Gear", desc: "International standard life jackets and life rings for all adults and children.", icon: "🦺" },
    { title: "Passenger Marine Insurance", desc: "Full commercial marine passenger insurance for maximum peace of mind.", icon: "🛡️" },
    { title: "English-Speaking Guide", desc: "Knowledgeable marine naturalist sharing fascinating ocean insights.", icon: "🎙️" },
    { title: "Wayside Loft Coordination", desc: "Stress-free morning pickup and harbour transport assistance.", icon: "🛺" },
  ];

  const itinerary = [
    {
      time: "05:45 AM – 06:00 AM",
      title: "Morning Pickup from Wayside Loft",
      desc: "Our team assists with your morning wake-up and arranges a quick tuk-tuk ride to Mirissa Fisheries Harbour.",
    },
    {
      time: "06:15 AM",
      title: "Harbour Check-in & Boarding",
      desc: "Meet your skipper and crew, receive your fitted life jacket, and board the spacious double-deck passenger cruiser.",
    },
    {
      time: "06:30 AM",
      title: "Departure into the Indian Ocean",
      desc: "The boat glides out of the harbour as the morning sun casts a golden glow over Mirissa's coastal headland.",
    },
    {
      time: "07:00 AM – 07:30 AM",
      title: "Breakfast & Refreshments",
      desc: "Enjoy a fresh breakfast pack with fresh tropical fruit, tea/coffee, and bottled water out on the open deck.",
    },
    {
      time: "07:30 AM – 10:30 AM",
      title: "Whale & Dolphin Watching Zone",
      desc: "Enter the deep ocean trench where Blue Whales feed and pods of spinner dolphins leap alongside the boat.",
    },
    {
      time: "11:00 AM – 11:30 AM",
      title: "Return to Mirissa Harbour",
      desc: "Dock back at Mirissa Harbour with unforgettable memories, photos, and smooth return transit to Wayside Loft.",
    },
  ];

  const species = [
    {
      name: "Blue Whale",
      tag: "Earth's Largest Mammal",
      desc: "Growing up to 30 meters long and weighing over 150 tonnes. Mirissa is one of the few places in the world where blue whales can be seen consistently close to shore.",
    },
    {
      name: "Spinner Dolphins",
      tag: "Playful Ocean Pods",
      desc: "Watch pods of up to hundreds of dolphins leaping, riding the bow waves, and performing breathtaking acrobatic spins in the air.",
    },
    {
      name: "Sperm & Bryde's Whales",
      tag: "Deep Ocean Divers",
      desc: "Encounter powerful sperm whales known for their characteristic square head and dramatic tail flukes before deep feeding dives.",
    },
    {
      name: "Sea Turtles & Flying Fish",
      tag: "Rich Marine Life",
      desc: "Keep your eyes peeled for olive ridley and green sea turtles resting on the surface, along with schools of flying fish skimming across the ocean.",
    },
  ];

  const faqs = [
    {
      q: "What is the best season for whale watching in Mirissa?",
      a: "The peak whale watching season in Mirissa runs from November to April, when the Indian Ocean is at its calmest and sighting probabilities reach 90%–95%. Tours operate during other months too, subject to daily sea conditions.",
    },
    {
      q: "What if no whales or dolphins are spotted during the tour?",
      a: "While sightings are exceptionally frequent, wildlife is wild and unpredictable. If no whales or dolphins are encountered on your trip, our partner operator offers a free second tour on the following available day!",
    },
    {
      q: "Is sea sickness a problem, and how is it managed?",
      a: "The deep sea swell can affect some guests. We provide complimentary sea sickness tablets (Avomine) at check-in (recommended to take 30 minutes before departure). We also advise eating a light breakfast and sitting in the airy, shaded middle section of the boat.",
    },
    {
      q: "How does booking and payment work via WhatsApp?",
      a: "You submit your requested date, passenger counts, and pickup preference through our form. This sends a pre-formatted message straight to Wayside Loft on WhatsApp (+94 760 087 674). We confirm the boat reservation immediately. You don't need to enter any credit card details online — payment is settled conveniently upon arrival.",
    },
    {
      q: "Is hotel pickup included?",
      a: "Yes! If you are staying at Wayside Loft Mirissa, our team coordinates your 6:00 AM harbour transfer with reliable trusted local drivers so you never have to stress about early morning logistics.",
    },
  ];

  return (
    <div className="bg-[#FAF9F5] min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative w-full py-20 md:py-28 bg-[#0E0D0B] text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0 opacity-45">
          <Image
            src="/whale-watching/tour-hero.jpeg"
            alt="Whale Watching Boat Tour Mirissa"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B] via-[#0E0D0B]/70 to-transparent z-0" />

        <div className="container max-w-6xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-serif font-medium text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.15]">
              Dolphin &amp; Whale Watching Mirissa Tour
            </h1>

            <p className="text-white/85 font-sans font-light text-sm sm:text-base md:text-lg leading-relaxed">
              Experience the awe of seeing Blue Whales, Sperm Whales, and energetic pods of spinner dolphins in their natural migration route off Mirissa. Enjoy an eco-friendly safari aboard a certified double-deck passenger cruiser with fresh breakfast included.
            </p>

            {/* Quick stats pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 font-sans text-xs">
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15">
                <span className="text-white/60 block text-[10px] uppercase tracking-wider">Duration</span>
                <span className="font-semibold text-white text-sm">3 – 5 Hours</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15">
                <span className="text-white/60 block text-[10px] uppercase tracking-wider">Departure</span>
                <span className="font-semibold text-white text-sm">6:30 AM Daily</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15">
                <span className="text-white/60 block text-[10px] uppercase tracking-wider">Starting Rate</span>
                <span className="font-semibold text-[#E8D9BE] text-sm">$48 / Adult</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15">
                <span className="text-white/60 block text-[10px] uppercase tracking-wider">Location</span>
                <span className="font-semibold text-white text-sm">Mirissa Harbour</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-4">
              <a
                href="#booking-request"
                className="w-full sm:w-auto px-8 py-4 bg-[#C4A87A] hover:bg-[#A8895E] text-white font-sans text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-md text-center"
              >
                Book via WhatsApp
              </a>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-sans text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.724-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.59 1.966 14.122.942 11.998.942c-5.437 0-9.864 4.371-9.868 9.8.001 1.814.502 3.59 1.451 5.158L2.613 21.33l5.59-1.455c.002-.001.002-.001.044-.021zM17.48 14.65c-.302-.152-1.793-.883-2.073-.984-.282-.102-.487-.152-.692.152-.205.304-.795.984-.974 1.186-.18.203-.36.228-.662.076-1.566-.783-2.584-1.378-3.611-2.148-.82-.618-1.517-1.332-1.929-2.043-.18-.305-.019-.47.132-.621.136-.137.302-.355.454-.533.151-.178.202-.304.302-.508.101-.203.05-.38-.025-.532-.075-.152-.693-1.67-.949-2.28-.25-.6-.525-.52-.722-.53-.186-.01-.399-.01-.612-.01-.213 0-.56.08-.853.406-.293.324-1.12 1.09-1.12 2.659 0 1.57 1.144 3.09 1.304 3.3 1.6 2.1 3.099 3.2 4.979 3.82.912.3 1.81.35 2.47.25.75-.11 2.29-.93 2.61-1.83.32-.9 0-1.67-.1-1.83-.1-.15-.3-.23-.6-.38z" />
                </svg>
                <span>Direct WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRICING CARDS SECTION */}
      <section className="py-12 bg-white border-b border-border/50">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C4A87A] font-sans">
              Special Wayside Loft Partner Pricing
            </span>
            <h2 className="font-serif font-medium text-2xl sm:text-3xl text-[#1A1815]">
              Transparent Rates with 20% Online Discount
            </h2>
            <p className="text-xs sm:text-sm text-[#6C6760] font-sans font-light">
              Official rates matching Mirissa Whale Watching operator partners with full inclusions and no hidden booking fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Adult Card */}
            <div className="rounded-3xl p-6 sm:p-8 border-2 border-[#C4A87A] bg-[#FAF9F5] shadow-md relative flex flex-col justify-between">
              <div className="absolute -top-3.5 right-6 bg-[#C4A87A] text-white px-3.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider font-sans">
                Most Popular • 20% OFF
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-serif font-medium text-2xl text-[#1A1815]">
                    Adult Ticket
                  </h3>
                  <span className="text-xs text-[#6C6760] font-sans">Ages 12 years and above</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif font-bold text-4xl sm:text-5xl text-[#1A1815]">
                    $48
                  </span>
                  <span className="text-sm font-sans text-[#6C6760]">USD / person</span>
                  <span className="line-through text-xs text-gray-400 font-sans ml-1">$60</span>
                </div>
                <ul className="space-y-2 pt-2 border-t border-border/50 font-sans text-xs text-[#6C6760]">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Double-deck passenger cruiser seat
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Fresh breakfast pack & fruit platter
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Certified life jackets & marine insurance
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Motion sickness tablets on demand
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <a
                  href="#booking-request"
                  className="w-full block py-3 text-center bg-[#1A1815] hover:bg-[#C4A87A] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors font-sans"
                >
                  Request Adult Booking
                </a>
              </div>
            </div>

            {/* Child Card */}
            <div className="rounded-3xl p-6 sm:p-8 border border-border/70 bg-white shadow-xs flex flex-col justify-between hover:border-[#C4A87A]/50 transition-colors">
              <div className="space-y-4">
                <div>
                  <h3 className="font-serif font-medium text-2xl text-[#1A1815]">
                    Child Ticket
                  </h3>
                  <span className="text-xs text-[#6C6760] font-sans">Ages 5 to 11.99 years</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif font-bold text-4xl sm:text-5xl text-[#1A1815]">
                    $24
                  </span>
                  <span className="text-sm font-sans text-[#6C6760]">USD / child</span>
                  <span className="line-through text-xs text-gray-400 font-sans ml-1">$30</span>
                </div>
                <ul className="space-y-2 pt-2 border-t border-border/50 font-sans text-xs text-[#6C6760]">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Specially fitted child safety life jacket
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Child breakfast pack & juices
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Family seating & marine naturalist guide
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Full marine passenger insurance
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <a
                  href="#booking-request"
                  className="w-full block py-3 text-center bg-[#FAF9F5] border border-border hover:border-[#C4A87A] text-[#1A1815] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors font-sans"
                >
                  Request Family Tour
                </a>
              </div>
            </div>

            {/* Infant Card */}
            <div className="rounded-3xl p-6 sm:p-8 border border-border/70 bg-white shadow-xs flex flex-col justify-between hover:border-[#C4A87A]/50 transition-colors">
              <div className="space-y-4">
                <div>
                  <h3 className="font-serif font-medium text-2xl text-[#1A1815]">
                    Infant / Baby
                  </h3>
                  <span className="text-xs text-[#6C6760] font-sans">Under 4 years old</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif font-bold text-4xl sm:text-5xl text-emerald-700">
                    FREE
                  </span>
                  <span className="text-sm font-sans text-[#6C6760]">($0.00)</span>
                </div>
                <ul className="space-y-2 pt-2 border-t border-border/50 font-sans text-xs text-[#6C6760]">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Complimentary boarding for babies
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Infant-sized life jacket provided
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Shaded cabin space available
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Must be accompanied by adult
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <a
                  href="#booking-request"
                  className="w-full block py-3 text-center bg-[#FAF9F5] border border-border hover:border-[#C4A87A] text-[#1A1815] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors font-sans"
                >
                  Include Baby in Request
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GALLERY & TOUR OVERVIEW */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Gallery Component */}
            <div className="lg:col-span-7">
              <WhaleGallery />
            </div>

            {/* Right: Overview Text */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C4A87A] font-sans">
                The Experience
              </span>
              <h2 className="font-serif font-medium text-3xl sm:text-4xl text-[#1A1815] leading-tight">
                Mirissa’s Most Responsible Whale Watching Cruise
              </h2>
              <div className="w-16 h-0.5 bg-[#C4A87A]" />
              <p className="text-[#6C6760] font-sans font-light text-sm sm:text-base leading-relaxed">
                Mirissa on Sri Lanka’s south coast offers one of the world’s rare maritime vantage points where the continental shelf drops rapidly into abyssal depths. Because deep-sea feeding grounds lie just 6 to 12 nautical miles off the coast, blue whales and sperm whales can be spotted within short cruising time.
              </p>
              <p className="text-[#6C6760] font-sans font-light text-sm sm:text-base leading-relaxed">
                Our partnering boat crew strictly adheres to the international guidelines set forth by the <strong className="text-[#1A1815] font-medium">Whale and Dolphin Conservation (WDC UK)</strong>. Vessels maintain a respectful minimum 100-meter distance, never cross a whale’s path, and idle engines to let the animals surface freely and safely.
              </p>

              <div className="pt-2 grid grid-cols-2 gap-4 font-sans text-xs">
                <div className="p-3.5 rounded-2xl bg-white border border-border/60">
                  <span className="font-serif font-semibold text-lg text-[#1A1815] block">95%</span>
                  <span className="text-[#6C6760]">Sightings probability during peak season</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-border/60">
                  <span className="font-serif font-semibold text-lg text-[#1A1815] block">100m</span>
                  <span className="text-[#6C6760]">Eco-friendly distance for whale safety</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT'S INCLUDED GRID */}
      <section className="py-16 bg-[#F8F6F1] border-y border-border/50">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C4A87A] font-sans">
              All-Inclusive Comfort
            </span>
            <h2 className="font-serif font-medium text-3xl text-[#1A1815]">
              Everything Included in Your Tour
            </h2>
            <p className="text-[#6C6760] font-sans text-sm font-light">
              From morning pickup assistance to breakfast on the water, we ensure you have a seamless and safe journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {inclusions.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-border/60 shadow-xs hover:border-[#C4A87A]/50 transition-colors space-y-3"
              >
                <div className="text-3xl">{item.icon}</div>
                <h3 className="font-serif font-semibold text-base text-[#1A1815]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#6C6760] font-sans leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MARINE WILDLIFE SPECIES */}
      <section className="py-16 md:py-20">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C4A87A] font-sans">
              Ocean Safari
            </span>
            <h2 className="font-serif font-medium text-3xl text-[#1A1815]">
              Marine Wildlife You May Encounter
            </h2>
            <p className="text-[#6C6760] font-sans text-sm font-light">
              Mirissa’s warm tropical waters are a rich biodiversity hotspot teeming with oceanic wonders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {species.map((sp, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-border/60 shadow-xs space-y-3 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C4A87A] font-sans block mb-1">
                    {sp.tag}
                  </span>
                  <h4 className="font-serif font-medium text-xl text-[#1A1815] mb-2">
                    {sp.name}
                  </h4>
                  <p className="text-xs text-[#6C6760] font-sans leading-relaxed font-light">
                    {sp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MORNING ITINERARY TIMELINE */}
      <section className="py-16 bg-white border-y border-border/50">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-14 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C4A87A] font-sans">
              Tour Schedule
            </span>
            <h2 className="font-serif font-medium text-3xl text-[#1A1815]">
              Your Morning Itinerary
            </h2>
            <p className="text-[#6C6760] font-sans text-sm font-light">
              Early departure ensures calmer morning seas and optimal whale sighting hours before afternoon winds pick up.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {itinerary.map((step, idx) => (
              <div
                key={idx}
                className="relative bg-[#FAF9F5] p-5 rounded-2xl border border-border/60 space-y-2.5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#C4A87A]/15 text-[#A8895E] font-sans text-[10px] font-bold tracking-wider mb-1">
                    {step.time}
                  </span>
                  <h4 className="font-serif font-semibold text-sm text-[#1A1815] mt-1">
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-[#6C6760] font-sans leading-relaxed mt-1 font-light">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE BOOKING REQUEST & WHATSAPP FORM */}
      <section id="booking-request" className="py-20 scroll-mt-24">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left information column */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C4A87A] font-sans">
                Hassle-Free Reservations
              </span>
              <h2 className="font-serif font-medium text-3xl sm:text-4xl text-[#1A1815] leading-tight">
                Request Your Whale Watching Boat Tour
              </h2>
              <div className="w-16 h-0.5 bg-[#C4A87A]" />
              <p className="text-[#6C6760] font-sans font-light text-sm sm:text-base leading-relaxed">
                Send your date, passenger numbers, and pickup request directly through WhatsApp. Our resident Wayside Loft host will immediately confirm boat seat availability and help arrange morning departure logistics.
              </p>

              {/* Trust Box */}
              <div className="bg-[#0E0D0B] text-white p-6 sm:p-7 rounded-3xl space-y-4">
                <div className="flex items-center gap-2.5 text-[#E8D9BE]">
                  <span className="text-xl">🛡️</span>
                  <h4 className="font-serif font-semibold text-base">
                    Why Book Through Wayside Loft?
                  </h4>
                </div>
                <ul className="space-y-2.5 text-xs text-white/80 font-sans font-light">
                  <li className="flex items-start gap-2">
                    <span className="text-[#C4A87A] font-bold">✓</span> Direct partner discount: $48 Adult / $24 Child
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#C4A87A] font-bold">✓</span> Free door-to-door morning wake-up & tuk-tuk coordination
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#C4A87A] font-bold">✓</span> Hand-picked, licensed passenger boats with double decks
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#C4A87A] font-bold">✓</span> Pay on arrival — zero online payment friction
                  </li>
                </ul>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-[#B0A99F]">Host Contact:</span>
                  <a
                    href="tel:+94760087674"
                    className="text-xs text-[#E8D9BE] hover:text-[#C4A87A] font-bold font-sans transition-colors"
                  >
                    +94 760 087 674
                  </a>
                </div>
              </div>
            </div>

            {/* Right form column */}
            <div className="lg:col-span-7">
              <WhaleWatchingBookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="py-16 bg-white border-t border-border/50">
        <div className="container max-w-4xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C4A87A] font-sans">
              Help & Answers
            </span>
            <h2 className="font-serif font-medium text-3xl text-[#1A1815]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group p-5 rounded-2xl bg-[#FAF9F5] border border-border/60 open:border-[#C4A87A]/50 transition-all cursor-pointer"
              >
                <summary className="font-serif font-semibold text-base text-[#1A1815] list-none flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <span className="text-[#C4A87A] text-lg transition-transform duration-300 group-open:rotate-180">
                    ▾
                  </span>
                </summary>
                <p className="mt-3 text-xs sm:text-sm text-[#6C6760] font-sans font-light leading-relaxed pt-2 border-t border-border/40">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. BOTTOM ASSISTANCE BANNER */}
      <section className="py-14 bg-[#0E0D0B] text-white">
        <div className="container max-w-5xl mx-auto px-4 text-center space-y-5">
          <h3 className="font-serif font-medium text-2xl sm:text-3xl text-[#E8D9BE]">
            Have Questions About Today&apos;s Sea Conditions or Weather?
          </h3>
          <p className="text-xs sm:text-sm text-white/70 font-sans max-w-xl mx-auto font-light leading-relaxed">
            Our team is always online and happy to provide real-time marine weather updates, boat schedules, or personalized travel advice.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-sans text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.724-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.59 1.966 14.122.942 11.998.942c-5.437 0-9.864 4.371-9.868 9.8.001 1.814.502 3.59 1.451 5.158L2.613 21.33l5.59-1.455c.002-.001.002-.001.044-.021zM17.48 14.65c-.302-.152-1.793-.883-2.073-.984-.282-.102-.487-.152-.692.152-.205.304-.795.984-.974 1.186-.18.203-.36.228-.662.076-1.566-.783-2.584-1.378-3.611-2.148-.82-.618-1.517-1.332-1.929-2.043-.18-.305-.019-.47.132-.621.136-.137.302-.355.454-.533.151-.178.202-.304.302-.508.101-.203.05-.38-.025-.532-.075-.152-.693-1.67-.949-2.28-.25-.6-.525-.52-.722-.53-.186-.01-.399-.01-.612-.01-.213 0-.56.08-.853.406-.293.324-1.12 1.09-1.12 2.659 0 1.57 1.144 3.09 1.304 3.3 1.6 2.1 3.099 3.2 4.979 3.82.912.3 1.81.35 2.47.25.75-.11 2.29-.93 2.61-1.83.32-.9 0-1.67-.1-1.83-.1-.15-.3-.23-.6-.38z" />
              </svg>
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="tel:+94760087674"
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-sans text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300"
            >
              Call Us: +94 760 087 674
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

