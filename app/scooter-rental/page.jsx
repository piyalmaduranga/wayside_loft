import Image from "next/image";
import ScooterBookingForm from "./_components/ScooterBookingForm";
import ScooterGallery from "./_components/ScooterGallery";
import ScooterLocationMap from "./_components/ScooterLocationMap";

export const metadata = {
  title: "Scooter Rental Mirissa | 2,500 LKR/Day | Wayside Loft Scooty Rental",
  description:
    "Rent a modern automatic scooter in Mirissa for 2,500 LKR per day. Free hotel delivery, 2 complimentary helmets, phone mount for GPS, and 24/7 assistance. Book via WhatsApp.",
  openGraph: {
    title: "Scooter Rental Mirissa | Wayside Loft Scooty Rental",
    description:
      "Explore Mirissa, Weligama, and the Southern Coast at your own pace. Automatic scooters for 2,500 LKR/day with free delivery and WhatsApp booking.",
    images: [
      {
        url: "/scooter-rental.png",
        width: 1024,
        height: 1024,
        alt: "Wayside Loft Scooter Rental Mirissa",
      },
    ],
  },
};

export default function ScooterRentalPage() {
  const directWhatsAppMsg = `Hi Wayside Loft, I would like to inquire about renting a scooter in Mirissa. Could you please share scooter availability?`;
  const directWhatsAppUrl = `https://wa.me/94760087674?text=${encodeURIComponent(directWhatsAppMsg)}`;
  const googleMapsUrl =
    "https://www.google.com/maps/place/Wayside+Loft+Scooty+Rental/data=!4m2!3m1!1s0x0:0xfdcbf09839aa460c?sa=X&ved=1t:2428&ictx=111";

  const perks = [
    { title: "2,500 LKR / Day", desc: "Transparent flat daily rate with no hidden charges or surprise surcharges.", icon: "💰" },
    { title: "2 Free Helmets", desc: "Sanitized, certified safety helmets provided for both rider and passenger.", icon: "🪖" },
    { title: "Free Hotel Delivery", desc: "We deliver and collect the scooter directly at your hotel or villa anywhere in Mirissa.", icon: "🛺" },
    { title: "Phone Mount for GPS", desc: "Sturdy mobile holder installed on handlebars for effortless navigation.", icon: "📱" },
    { title: "Modern Automatics", desc: "Reliable 110cc – 125cc Honda Dio, Yamaha RayZR & TVS Ntorq models.", icon: "🛵" },
    { title: "24/7 Roadside Help", desc: "Quick local roadside assistance across Mirissa, Weligama, and Matara.", icon: "🛠️" },
    { title: "Flexible Duration", desc: "Rent for 1 single day or extended weeks with simple renewal via WhatsApp.", icon: "📅" },
    { title: "Luggage Storage", desc: "Free temporary luggage storage at Wayside Loft while you ride.", icon: "🧳" },
  ];

  const routes = [
    {
      title: "Secret Beach & Coconut Tree Hill",
      time: "5 – 10 Mins",
      desc: "Tackle the scenic palm-shaded hilly trail to Secret Beach for tranquil swimming, then ride to Coconut Tree Hill for the quintessential cliffside sunset.",
    },
    {
      title: "Weligama Bay Surf Coast",
      time: "12 – 15 Mins",
      desc: "Cruise along the coastal ocean road to Weligama for beginner surfing lessons, bohemian beach shacks, and vibrant specialty coffee roasters.",
    },
    {
      title: "Ahangama & Midigama Surf Breaks",
      time: "20 – 25 Mins",
      desc: "Ride past stilt fishermen to iconic surf spots like Lazy Left and Rams, exploring chic boutique cafes and sunset cocktail lounges.",
    },
    {
      title: "Galle Dutch Fort Heritage Ride",
      time: "40 – 45 Mins",
      desc: "An incredible coastal day cruise to the UNESCO World Heritage Galle Fort, featuring 17th-century ramparts, cobblestone alleys, and gelato parlors.",
    },
  ];

  const faqs = [
    {
      q: "What is the daily rental price and what is included?",
      a: "Our standard rental rate is 2,500 LKR per day (approx. $8.50 USD). Every rental includes up to 2 sanitized helmets, a handlebar phone mount for GPS, free hotel delivery anywhere across Mirissa, and 24/7 roadside assistance.",
    },
    {
      q: "How many scooters can I request at once?",
      a: "Guests can request up to 3 scooters per booking request through our form. If you require a larger fleet for group travels, please message our host directly on WhatsApp (+94 760 087 674).",
    },
    {
      q: "What driving license is required to ride in Sri Lanka?",
      a: "Under Sri Lankan traffic regulations, foreign tourists legally require an International Driving Permit (IDP) or a temporary endorsement from the Automobile Association of Ceylon (AAC). If you hold your national home country license, our team can guide you on the quick endorsement process.",
    },
    {
      q: "Is a security deposit required?",
      a: "Yes, standard practice in Sri Lanka is either a refundable cash deposit of $150 USD (or equivalent 45,000 LKR) returned immediately when you return the bike undamaged, or leaving your original traveling passport securely locked in our hotel safe.",
    },
    {
      q: "Can the scooter be delivered to my hotel in Mirissa?",
      a: "Absolutely! We provide free delivery and pickup to any hotel, guesthouse, or villa in Mirissa. Simply choose 'Hotel Delivery' in the request form and provide your accommodation name.",
    },
    {
      q: "Where is the Wayside Loft Scooty Rental location?",
      a: "Our hub is located at Wayside Loft on Yatipila Road, Mirissa (81740) — just 5 minutes walk from Mirissa main beach. You can find our exact location on Google Maps: Wayside Loft Scooty Rental.",
    },
  ];

  return (
    <div className="bg-[#FAF9F5] min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative w-full py-20 md:py-28 bg-[#0E0D0B] text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0 opacity-40">
          <Image
            src="/scooter-rental/tourists-on-red-honda-dio.jpg"
            alt="Foreign tourists riding red Honda Dio scooter in Mirissa"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B] via-[#0E0D0B]/75 to-transparent z-0" />

        <div className="container max-w-6xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-serif font-medium text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.15]">
              Wayside Loft Scooter Rental Mirissa
            </h1>

            <p className="text-white/85 font-sans font-light text-sm sm:text-base md:text-lg leading-relaxed">
              Discover secret beaches, surf breaks, and coastal headlands with complete freedom. We provide reliable automatic scooters for just <strong className="text-[#E8D9BE] font-medium">2,500 LKR per day</strong> with free Mirissa hotel delivery, complimentary helmets, and 24/7 roadside care.
            </p>

            {/* Quick stats pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 font-sans text-xs">
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15">
                <span className="text-white/60 block text-[10px] uppercase tracking-wider">Daily Rate</span>
                <span className="font-semibold text-[#E8D9BE] text-sm">2,500 LKR / Day</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15">
                <span className="text-white/60 block text-[10px] uppercase tracking-wider">Helmets</span>
                <span className="font-semibold text-white text-sm">2 Free Helmets</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15">
                <span className="text-white/60 block text-[10px] uppercase tracking-wider">Delivery</span>
                <span className="font-semibold text-white text-sm">Free in Mirissa</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15">
                <span className="text-white/60 block text-[10px] uppercase tracking-wider">Hub</span>
                <span className="font-semibold text-white text-sm">Yatipila Road</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-4">
              <a
                href="#scooter-booking"
                className="w-full sm:w-auto px-8 py-4 bg-[#C4A87A] hover:bg-[#A8895E] text-white font-sans text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-md text-center"
              >
                Reserve via WhatsApp
              </a>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-sans text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>📍 View Location on Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUE PROPOSITION & HIGHLIGHT CARD */}
      <section className="py-12 bg-white border-b border-border/50">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Feature Image */}
            <div className="lg:col-span-5 relative h-72 sm:h-96 rounded-3xl overflow-hidden border border-border/60 bg-[#FAF9F5] shadow-sm">
              <Image
                src="/scooter-rental/wayside-honda-dio-red.webp"
                alt="Brand new red Honda Dio 110cc scooters at Wayside Loft"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-4 left-4 bg-[#0E0D0B]/90 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-[11px] font-bold font-sans border border-white/20">
                Brand New 110cc Honda Dio • 2,500 LKR / Day
              </div>
            </div>

            {/* Content info */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C4A87A] font-sans">
                The Most Convenient Way to Travel
              </span>
              <h2 className="font-serif font-medium text-2xl sm:text-3xl md:text-4xl text-[#1A1815] leading-tight">
                Why Renting a Scooter in Mirissa is Essential
              </h2>
              <div className="w-16 h-0.5 bg-[#C4A87A]" />
              <p className="text-[#6C6760] font-sans font-light text-sm sm:text-base leading-relaxed">
                While Mirissa town and main beach are walkable, the finest hidden treasures—such as Secret Beach, Coconut Tree Hill, Madiha sea turtle point, and the surf breaks of Weligama and Midigama—are best explored on two wheels.
              </p>
              <p className="text-[#6C6760] font-sans font-light text-sm sm:text-base leading-relaxed">
                Rather than negotiating tuk-tuk fares for every short journey or waiting on local buses, our automatic scooters offer total independence. Pick up your scooter at our Yatipila Road hub, or have our team deliver it right outside your room.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 font-sans text-xs">
                <div className="p-3 bg-[#FAF9F5] rounded-xl border border-border/50">
                  <span className="font-bold text-[#1A1815] block">Automatic</span>
                  <span className="text-[#6C6760] text-[11px]">Twist &amp; go 110-125cc</span>
                </div>
                <div className="p-3 bg-[#FAF9F5] rounded-xl border border-border/50">
                  <span className="font-bold text-[#1A1815] block">Max 3 Bikes</span>
                  <span className="text-[#6C6760] text-[11px]">Per guest request</span>
                </div>
                <div className="p-3 bg-[#FAF9F5] rounded-xl border border-border/50 col-span-2 sm:col-span-1">
                  <span className="font-bold text-[#1A1815] block">Zero Card Fees</span>
                  <span className="text-[#6C6760] text-[11px]">Pay cash on delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PHOTO GALLERY & SCENIC RIDES */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Gallery Left */}
            <div className="lg:col-span-7">
              <ScooterGallery />
            </div>

            {/* Overview Right */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C4A87A] font-sans">
                Fleet &amp; Maintenance
              </span>
              <h2 className="font-serif font-medium text-3xl sm:text-4xl text-[#1A1815] leading-tight">
                Maintained to High Standards for Safety &amp; Comfort
              </h2>
              <div className="w-16 h-0.5 bg-[#C4A87A]" />
              <p className="text-[#6C6760] font-sans font-light text-sm sm:text-base leading-relaxed">
                Every scooter in our fleet undergoes regular mechanical inspections, brake tuning, oil changes, and tire safety checks before each rental.
              </p>
              <p className="text-[#6C6760] font-sans font-light text-sm sm:text-base leading-relaxed">
                Whether you are riding solo or with a partner, our bikes handle Sri Lanka’s coastal roads with ease. We also provide full phone mounts for hassle-free Google Maps navigation and clean, sanitized helmets in multiple sizes.
              </p>

              <div className="pt-2 grid grid-cols-2 gap-4 font-sans text-xs">
                <div className="p-3.5 rounded-2xl bg-white border border-border/60">
                  <span className="font-serif font-semibold text-lg text-[#1A1815] block">24/7</span>
                  <span className="text-[#6C6760]">Emergency roadside assistance</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-border/60">
                  <span className="font-serif font-semibold text-lg text-[#1A1815] block">100%</span>
                  <span className="text-[#6C6760]">Clean automatic transmissions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ALL INCLUSIONS GRID */}
      <section className="py-16 bg-[#F8F6F1] border-y border-border/50">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C4A87A] font-sans">
              All-Inclusive Perks
            </span>
            <h2 className="font-serif font-medium text-3xl text-[#1A1815]">
              Everything Included in Your 2,500 LKR Rental
            </h2>
            <p className="text-[#6C6760] font-sans text-sm font-light">
              Clear terms and complimentary add-ons to ensure your Southern Coast ride is worry-free.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((item, idx) => (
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

      {/* 5. POPULAR COASTAL DAY-TRIPS FROM MIRISSA */}
      <section className="py-16 md:py-20">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C4A87A] font-sans">
              Scenic Itineraries
            </span>
            <h2 className="font-serif font-medium text-3xl text-[#1A1815]">
              Top Day-Trips You Can Take by Scooter
            </h2>
            <p className="text-[#6C6760] font-sans text-sm font-light">
              Mirissa is the perfect central base to ride up and down the picturesque Southern Coast of Sri Lanka.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {routes.map((rt, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-border/60 shadow-xs space-y-3 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#C4A87A]/15 text-[#A8895E] font-sans text-[10px] font-bold tracking-wider mb-2">
                    ⏱ {rt.time}
                  </span>
                  <h4 className="font-serif font-medium text-xl text-[#1A1815] mb-2">
                    {rt.title}
                  </h4>
                  <p className="text-xs text-[#6C6760] font-sans leading-relaxed font-light">
                    {rt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE BOOKING FORM */}
      <section id="scooter-booking" className="py-20 bg-white border-y border-border/50 scroll-mt-24">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left information column */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C4A87A] font-sans">
                Simple &amp; Direct
              </span>
              <h2 className="font-serif font-medium text-3xl sm:text-4xl text-[#1A1815] leading-tight">
                Request Your Scooter Rental via WhatsApp
              </h2>
              <div className="w-16 h-0.5 bg-[#C4A87A]" />
              <p className="text-[#6C6760] font-sans font-light text-sm sm:text-base leading-relaxed">
                Choose your rental dates, number of scooters (up to 3), and pickup preference. Our resident Wayside Loft host will immediately confirm bike availability and coordinate handover.
              </p>

              {/* Trust Box */}
              <div className="bg-[#0E0D0B] text-white p-6 sm:p-7 rounded-3xl space-y-4">
                <div className="flex items-center gap-2.5 text-[#E8D9BE]">
                  <span className="text-xl">🛵</span>
                  <h4 className="font-serif font-semibold text-base">
                    Rental Terms &amp; Guidelines
                  </h4>
                </div>
                <ul className="space-y-2.5 text-xs text-white/80 font-sans font-light">
                  <li className="flex items-start gap-2">
                    <span className="text-[#C4A87A] font-bold">✓</span> Rate: 2,500 LKR per day per scooter
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#C4A87A] font-bold">✓</span> Maximum 3 scooters per booking request
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#C4A87A] font-bold">✓</span> Free delivery anywhere across Mirissa
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#C4A87A] font-bold">✓</span> Deposit: $150 USD cash deposit or original passport
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#C4A87A] font-bold">✓</span> Valid Driving License (IDP or temporary endorsement)
                  </li>
                </ul>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-[#B0A99F]">Rental Hotline:</span>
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
              <ScooterBookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* 7. GOOGLE MAPS LOCATION SECTION */}
      <section className="py-20 bg-[#FAF9F5]">
        <div className="container max-w-6xl mx-auto px-4 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C4A87A] font-sans">
              Find Our Location
            </span>
            <h2 className="font-serif font-medium text-3xl text-[#1A1815]">
              Wayside Loft Scooty Rental On Google Maps
            </h2>
            <p className="text-[#6C6760] font-sans text-sm font-light">
              Visit our scooter rental hub on Yatipila Road, or let us drop off your bike at your hotel.
            </p>
          </div>

          <ScooterLocationMap />
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="py-16 bg-white border-t border-border/50">
        <div className="container max-w-4xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C4A87A] font-sans">
              Help &amp; Questions
            </span>
            <h2 className="font-serif font-medium text-3xl text-[#1A1815]">
              Frequently Asked Questions About Scooter Rentals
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
            Ready to Cruise the Southern Coast of Sri Lanka?
          </h3>
          <p className="text-xs sm:text-sm text-white/70 font-sans max-w-xl mx-auto font-light leading-relaxed">
            Message us anytime on WhatsApp for immediate availability, custom delivery timings, or local route suggestions.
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

