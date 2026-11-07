"use client";

import { useState, useMemo } from "react";
import { countryCodes, getFlagEmoji } from "@/app/_lib/countryCodes";

const ADULT_PRICE = 48;
const CHILD_PRICE = 24;
const INFANT_PRICE = 0;

export default function WhaleWatchingBookingForm() {
  // Tomorrow's date formatted as YYYY-MM-DD
  const tomorrowStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }, []);

  const [date, setDate] = useState(tomorrowStr);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(() => {
    return countryCodes.find((c) => c.code === "LK") || countryCodes[0];
  });
  const [localPhone, setLocalPhone] = useState("");

  const [pickupOption, setPickupOption] = useState("wayside"); // "wayside" | "other"
  const [customHotel, setCustomHotel] = useState("");

  // Special options
  const [dietary, setDietary] = useState("Standard"); // "Standard" | "Vegetarian" | "Vegan"
  const [needSeasickPills, setNeedSeasickPills] = useState(true);
  const [needTukTuk, setNeedTukTuk] = useState(true);
  const [notes, setNotes] = useState("");

  const [submitted, setSubmitted] = useState(false);

  // Price calculations
  const adultTotal = adults * ADULT_PRICE;
  const childTotal = children * CHILD_PRICE;
  const grandTotal = adultTotal + childTotal;
  const totalGuests = adults + children + infants;

  // Build structured WhatsApp message
  const generateWhatsAppMessage = () => {
    const formattedDate = date
      ? new Date(date + "T00:00:00").toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "Not specified";

    const pickupText =
      pickupOption === "wayside"
        ? "Wayside Loft Mirissa (Yatipila Road)"
        : customHotel.trim() || "Mirissa Hotel / Villa";

    const phoneWithDial = localPhone.trim()
      ? `${selectedCountry.dial} ${localPhone.trim()}`
      : "Not provided";

    return `*WHALE WATCHING TOUR BOOKING REQUEST*
Wayside Loft Guest House, Mirissa
─────────────────────────
📅 *Tour Date:* ${formattedDate}
⏰ *Departure Time:* 6:30 AM (Harbour check-in 6:00 AM)

👤 *Lead Guest:* ${fullName.trim() || "Guest"}
📱 *WhatsApp/Phone:* ${phoneWithDial}
${email.trim() ? `✉️ *Email:* ${email.trim()}\n` : ""}📍 *Pickup Location:* ${pickupText}
🛺 *Harbour Transfer Assistance:* ${needTukTuk ? "Yes, please coordinate pickup" : "No, self-transfer to harbour"}

👥 *Guests Breakdown:*
• Adults (12+ yrs): ${adults} × $${ADULT_PRICE} = $${adultTotal}
${children > 0 ? `• Children (5-11 yrs): ${children} × $${CHILD_PRICE} = $${childTotal}\n` : ""}${infants > 0 ? `• Infants (under 4 yrs): ${infants} (Free)\n` : ""}💰 *Estimated Total:* $${grandTotal} USD

📋 *Preferences & Notes:*
• Breakfast: ${dietary}
• Motion Sickness Pills (Avomine): ${needSeasickPills ? "Yes please" : "Not needed"}
${notes.trim() ? `• Special Request: ${notes.trim()}\n` : ""}─────────────────────────
Please confirm boat availability and morning pickup time. Thank you!`;
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (totalGuests < 1) {
      alert("Please select at least 1 guest.");
      return;
    }
    if (!fullName.trim()) {
      alert("Please provide the lead guest name.");
      return;
    }

    const message = generateWhatsAppMessage();
    const url = `https://wa.me/94760087674?text=${encodeURIComponent(message)}`;

    setSubmitted(true);
    // Open WhatsApp in a new tab
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#C4A87A]/30 shadow-lg relative overflow-hidden">
      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#C4A87A] via-[#E8D9BE] to-[#C4A87A]" />

      {!submitted ? (
        <form onSubmit={handleSendWhatsApp} className="space-y-7">
          {/* Header */}
          <div className="border-b border-[#1A1815]/10 pb-5">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4A87A] font-sans">
                Instant WhatsApp Booking Request
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Availability
              </span>
            </div>
            <h3 className="font-serif font-medium text-2xl sm:text-3xl text-[#1A1815]">
              Reserve Your Ocean Safari
            </h3>
            <p className="text-xs sm:text-sm text-[#6C6760] font-sans mt-1">
              No credit card required. Fill in the details below to generate a pre-formatted booking request directly to Wayside Loft’s reservation desk.
            </p>
          </div>

          {/* 1. Date Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1815] mb-2 font-sans">
              1. Select Tour Date <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type="date"
                min={tomorrowStr}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full px-4 py-3.5 rounded-xl border border-[rgba(26,24,21,0.15)] bg-[#FAF9F5] text-[#1A1815] font-sans text-sm focus:outline-none focus:border-[#C4A87A] focus:ring-2 focus:ring-[#C4A87A]/20 transition-all cursor-pointer"
              />
              <span className="text-[11px] text-[#6C6760] mt-1.5 block">
                Tours depart daily at 6:30 AM from Mirissa Harbour (Check-in 6:00 AM).
              </span>
            </div>
          </div>

          {/* 2. Guest Count Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1815] mb-2.5 font-sans">
              2. Number of Passengers <span className="text-rose-500">*</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Adults */}
              <div className="p-3.5 rounded-2xl border border-[rgba(26,24,21,0.12)] bg-[#FAF9F5]/70 flex flex-col justify-between">
                <div className="mb-2">
                  <span className="font-serif font-semibold text-sm text-[#1A1815] block">
                    Adults
                  </span>
                  <span className="text-[11px] text-[#6C6760] block font-sans">
                    Age 12+ years
                  </span>
                  <span className="text-xs font-bold text-[#A8895E] block mt-0.5">
                    $48 <span className="line-through text-gray-400 font-normal text-[10px]">$60</span>
                  </span>
                </div>
                <div className="flex items-center justify-between bg-white rounded-lg border border-[rgba(26,24,21,0.12)] px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setAdults((prev) => Math.max(1, prev - 1))}
                    disabled={adults <= 1}
                    className="w-7 h-7 flex items-center justify-center text-sm font-bold text-[#1A1815] hover:bg-gray-100 rounded disabled:opacity-30 cursor-pointer"
                  >
                    –
                  </button>
                  <span className="font-sans font-bold text-sm text-[#1A1815] px-2">
                    {adults}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAdults((prev) => prev + 1)}
                    className="w-7 h-7 flex items-center justify-center text-sm font-bold text-[#1A1815] hover:bg-gray-100 rounded cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="p-3.5 rounded-2xl border border-[rgba(26,24,21,0.12)] bg-[#FAF9F5]/70 flex flex-col justify-between">
                <div className="mb-2">
                  <span className="font-serif font-semibold text-sm text-[#1A1815] block">
                    Children
                  </span>
                  <span className="text-[11px] text-[#6C6760] block font-sans">
                    Age 5 – 11 yrs
                  </span>
                  <span className="text-xs font-bold text-[#A8895E] block mt-0.5">
                    $24 <span className="line-through text-gray-400 font-normal text-[10px]">$30</span>
                  </span>
                </div>
                <div className="flex items-center justify-between bg-white rounded-lg border border-[rgba(26,24,21,0.12)] px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setChildren((prev) => Math.max(0, prev - 1))}
                    disabled={children <= 0}
                    className="w-7 h-7 flex items-center justify-center text-sm font-bold text-[#1A1815] hover:bg-gray-100 rounded disabled:opacity-30 cursor-pointer"
                  >
                    –
                  </button>
                  <span className="font-sans font-bold text-sm text-[#1A1815] px-2">
                    {children}
                  </span>
                  <button
                    type="button"
                    onClick={() => setChildren((prev) => prev + 1)}
                    className="w-7 h-7 flex items-center justify-center text-sm font-bold text-[#1A1815] hover:bg-gray-100 rounded cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Infants */}
              <div className="p-3.5 rounded-2xl border border-[rgba(26,24,21,0.12)] bg-[#FAF9F5]/70 flex flex-col justify-between">
                <div className="mb-2">
                  <span className="font-serif font-semibold text-sm text-[#1A1815] block">
                    Infants
                  </span>
                  <span className="text-[11px] text-[#6C6760] block font-sans">
                    Under 4 years
                  </span>
                  <span className="text-xs font-bold text-emerald-700 block mt-0.5">
                    FREE ($0)
                  </span>
                </div>
                <div className="flex items-center justify-between bg-white rounded-lg border border-[rgba(26,24,21,0.12)] px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setInfants((prev) => Math.max(0, prev - 1))}
                    disabled={infants <= 0}
                    className="w-7 h-7 flex items-center justify-center text-sm font-bold text-[#1A1815] hover:bg-gray-100 rounded disabled:opacity-30 cursor-pointer"
                  >
                    –
                  </button>
                  <span className="font-sans font-bold text-sm text-[#1A1815] px-2">
                    {infants}
                  </span>
                  <button
                    type="button"
                    onClick={() => setInfants((prev) => prev + 1)}
                    className="w-7 h-7 flex items-center justify-center text-sm font-bold text-[#1A1815] hover:bg-gray-100 rounded cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Lead Guest Details */}
          <div className="space-y-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1815] font-sans">
              3. Lead Guest Information <span className="text-rose-500">*</span>
            </label>

            <div>
              <input
                type="text"
                placeholder="Full Name (e.g. Sarah Jenkins)"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-[rgba(26,24,21,0.15)] bg-[#FAF9F5] text-[#1A1815] font-sans text-sm focus:outline-none focus:border-[#C4A87A] focus:ring-2 focus:ring-[#C4A87A]/20 transition-all placeholder:text-gray-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Phone with Country Code */}
              <div>
                <div className="flex gap-2">
                  <div className="relative shrink-0">
                    <select
                      value={selectedCountry.code}
                      onChange={(e) => {
                        const match = countryCodes.find((c) => c.code === e.target.value);
                        if (match) setSelectedCountry(match);
                      }}
                      className="border border-[rgba(26,24,21,0.15)] text-sm px-2.5 py-3 rounded-xl bg-[#FAF9F5] text-[#1A1815] cursor-pointer font-sans appearance-none pr-7 outline-none focus:border-[#C4A87A]"
                    >
                      {countryCodes.map((c) => (
                        <option key={c.code} value={c.code}>
                          {getFlagEmoji(c.code)} {c.dial}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none text-[8px] text-[#6C6760]">
                      ▼
                    </div>
                  </div>
                  <input
                    type="tel"
                    placeholder="WhatsApp Phone Number"
                    value={localPhone}
                    onChange={(e) => setLocalPhone(e.target.value)}
                    required
                    className="flex-1 px-4 py-3 rounded-xl border border-[rgba(26,24,21,0.15)] bg-[#FAF9F5] text-[#1A1815] font-sans text-sm focus:outline-none focus:border-[#C4A87A] focus:ring-2 focus:ring-[#C4A87A]/20 transition-all placeholder:text-gray-400"
                  />
                </div>
                <span className="text-[10px] text-[#6C6760] mt-1 block">
                  We will contact you via WhatsApp for instant confirmation.
                </span>
              </div>

              {/* Email (Optional) */}
              <div>
                <input
                  type="email"
                  placeholder="Email Address (Optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[rgba(26,24,21,0.15)] bg-[#FAF9F5] text-[#1A1815] font-sans text-sm focus:outline-none focus:border-[#C4A87A] focus:ring-2 focus:ring-[#C4A87A]/20 transition-all placeholder:text-gray-400"
                />
              </div>
            </div>
          </div>

          {/* 4. Pickup Location */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1815] mb-2.5 font-sans">
              4. Pickup & Accommodation
            </label>
            <div className="space-y-2.5">
              <label className="flex items-center gap-3 p-3 rounded-xl border border-[rgba(26,24,21,0.12)] bg-[#FAF9F5]/70 cursor-pointer hover:border-[#C4A87A]/50 transition-colors">
                <input
                  type="radio"
                  name="pickupOption"
                  checked={pickupOption === "wayside"}
                  onChange={() => setPickupOption("wayside")}
                  className="accent-[#C4A87A] w-4 h-4 cursor-pointer"
                />
                <div className="text-xs sm:text-sm font-sans">
                  <span className="font-semibold text-[#1A1815]">Staying at Wayside Loft Mirissa</span>
                  <span className="text-[#6C6760] block text-[11px]">
                    We will organize your early morning departure directly from our guest house.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 rounded-xl border border-[rgba(26,24,21,0.12)] bg-[#FAF9F5]/70 cursor-pointer hover:border-[#C4A87A]/50 transition-colors">
                <input
                  type="radio"
                  name="pickupOption"
                  checked={pickupOption === "other"}
                  onChange={() => setPickupOption("other")}
                  className="accent-[#C4A87A] w-4 h-4 mt-0.5 cursor-pointer"
                />
                <div className="flex-1 text-xs sm:text-sm font-sans">
                  <span className="font-semibold text-[#1A1815]">Staying at another Hotel or Villa in Mirissa</span>
                  {pickupOption === "other" && (
                    <input
                      type="text"
                      placeholder="Enter Hotel / Villa Name & Address"
                      value={customHotel}
                      onChange={(e) => setCustomHotel(e.target.value)}
                      className="mt-2 w-full px-3 py-2 rounded-lg border border-[rgba(26,24,21,0.15)] bg-white text-[#1A1815] text-xs focus:outline-none focus:border-[#C4A87A]"
                    />
                  )}
                </div>
              </label>
            </div>
          </div>

          {/* 5. Preferences & Inclusions */}
          <div className="bg-[#FAF9F5] rounded-2xl p-4 sm:p-5 border border-border/60 space-y-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1A1815] font-sans block">
              5. Tour Inclusions & Preferences
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
              {/* Breakfast preference */}
              <div className="space-y-1">
                <span className="text-[#6C6760] font-medium block">Breakfast Pack Preference:</span>
                <select
                  value={dietary}
                  onChange={(e) => setDietary(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[rgba(26,24,21,0.15)] bg-white text-[#1A1815] text-xs focus:outline-none focus:border-[#C4A87A]"
                >
                  <option value="Standard">Standard (Sandwiches, Boiled Egg, Fruit)</option>
                  <option value="Vegetarian">Vegetarian Pack</option>
                  <option value="Vegan">Vegan / Fresh Fruit Pack</option>
                </select>
              </div>

              {/* Checkboxes */}
              <div className="flex flex-col justify-end space-y-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-[#1A1815]">
                  <input
                    type="checkbox"
                    checked={needSeasickPills}
                    onChange={(e) => setNeedSeasickPills(e.target.checked)}
                    className="accent-[#C4A87A] w-4 h-4 rounded"
                  />
                  <span>Provide Motion Sickness Tablets (Avomine)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-xs text-[#1A1815]">
                  <input
                    type="checkbox"
                    checked={needTukTuk}
                    onChange={(e) => setNeedTukTuk(e.target.checked)}
                    className="accent-[#C4A87A] w-4 h-4 rounded"
                  />
                  <span>Arrange Morning Harbour Tuk-Tuk Transfer</span>
                </label>
              </div>
            </div>

            <div>
              <textarea
                rows={2}
                placeholder="Any special requests, celebration, or accessibility notes?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[rgba(26,24,21,0.15)] bg-white text-[#1A1815] font-sans text-xs focus:outline-none focus:border-[#C4A87A] placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Price Breakdown Card */}
          <div className="bg-[#0E0D0B] text-white rounded-2xl p-5 sm:p-6 space-y-3 font-sans">
            <div className="flex items-center justify-between text-xs text-[#B0A99F] pb-2 border-b border-white/10">
              <span>Itemized Price Breakdown</span>
              <span className="text-[#E8D9BE]">Direct Wayside Loft Partner Rate</span>
            </div>

            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-white/80">
                  {adults} × Adult Passenger{adults > 1 ? "s" : ""} ($48)
                </span>
                <span className="font-semibold">${adultTotal} USD</span>
              </div>

              {children > 0 && (
                <div className="flex justify-between">
                  <span className="text-white/80">
                    {children} × Child Ticket{children > 1 ? "s" : ""} ($24)
                  </span>
                  <span className="font-semibold">${childTotal} USD</span>
                </div>
              )}

              {infants > 0 && (
                <div className="flex justify-between">
                  <span className="text-white/80">
                    {infants} × Infant{infants > 1 ? "s" : ""} (&lt;4 yrs)
                  </span>
                  <span className="font-semibold text-emerald-400">FREE ($0)</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs text-[#B0A99F] block">Total Estimated Cost</span>
                <span className="text-[11px] text-emerald-400">Includes breakfast pack & marine insurance</span>
              </div>
              <div className="text-right">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-[#E8D9BE]">
                  ${grandTotal} <span className="text-xs font-sans font-normal text-white/70">USD</span>
                </span>
              </div>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="space-y-3 pt-2">
            <button
              type="submit"
              className="w-full py-4 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white font-sans text-xs sm:text-sm font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-md flex items-center justify-center gap-3 cursor-pointer group"
            >
              <svg className="w-5 h-5 fill-current transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.724-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.59 1.966 14.122.942 11.998.942c-5.437 0-9.864 4.371-9.868 9.8.001 1.814.502 3.59 1.451 5.158L2.613 21.33l5.59-1.455c.002-.001.002-.001.044-.021zM17.48 14.65c-.302-.152-1.793-.883-2.073-.984-.282-.102-.487-.152-.692.152-.205.304-.795.984-.974 1.186-.18.203-.36.228-.662.076-1.566-.783-2.584-1.378-3.611-2.148-.82-.618-1.517-1.332-1.929-2.043-.18-.305-.019-.47.132-.621.136-.137.302-.355.454-.533.151-.178.202-.304.302-.508.101-.203.05-.38-.025-.532-.075-.152-.693-1.67-.949-2.28-.25-.6-.525-.52-.722-.53-.186-.01-.399-.01-.612-.01-.213 0-.56.08-.853.406-.293.324-1.12 1.09-1.12 2.659 0 1.57 1.144 3.09 1.304 3.3 1.6 2.1 3.099 3.2 4.979 3.82.912.3 1.81.35 2.47.25.75-.11 2.29-.93 2.61-1.83.32-.9 0-1.67-.1-1.83-.1-.15-.3-.23-.6-.38z" />
              </svg>
              <span>Send Booking Request via WhatsApp</span>
            </button>
            <p className="text-center text-[11px] text-[#6C6760] font-sans">
              ⚡ Instant response from Wayside Loft host Piyal • No advance payment required online
            </p>
          </div>
        </form>
      ) : (
        /* Prepared / Success State */
        <div className="space-y-6 animate-fadeIn font-sans">
          <div className="flex items-center gap-3 text-emerald-800 bg-emerald-50 px-4 py-3.5 rounded-2xl border border-emerald-200">
            <svg className="w-6 h-6 shrink-0 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 className="font-serif font-semibold text-base text-[#1A1815]">
                Booking Request Prepared!
              </h4>
              <p className="text-xs text-[#6C6760]">
                If WhatsApp didn’t open automatically, click the button below to send your details directly.
              </p>
            </div>
          </div>

          {/* Request summary */}
          <div className="bg-[#FAF9F5] rounded-2xl p-5 border border-border/60 space-y-3 text-xs sm:text-sm">
            <h5 className="font-serif font-semibold text-sm text-[#1A1815] pb-2 border-b border-border/40">
              Booking Summary
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-[#6C6760] block text-[11px] uppercase tracking-wider font-medium">Guest Name</span>
                <span className="text-[#1A1815] font-semibold">{fullName}</span>
              </div>
              <div>
                <span className="text-[#6C6760] block text-[11px] uppercase tracking-wider font-medium">Tour Date</span>
                <span className="text-[#1A1815] font-semibold">{date} (06:30 AM departure)</span>
              </div>
              <div>
                <span className="text-[#6C6760] block text-[11px] uppercase tracking-wider font-medium">Passengers</span>
                <span className="text-[#1A1815] font-semibold">
                  {adults} Adult{adults > 1 ? "s" : ""}
                  {children > 0 && `, ${children} Child`}
                  {infants > 0 && `, ${infants} Infant`}
                </span>
              </div>
              <div>
                <span className="text-[#6C6760] block text-[11px] uppercase tracking-wider font-medium">Estimated Total</span>
                <span className="text-[#A8895E] font-bold text-base">${grandTotal} USD</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[#6C6760] block text-[11px] uppercase tracking-wider font-medium">Pickup Spot</span>
                <span className="text-[#1A1815]">
                  {pickupOption === "wayside" ? "Wayside Loft Mirissa (Yatipila Road)" : customHotel || "Mirissa Hotel"}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={`https://wa.me/94760087674?text=${encodeURIComponent(generateWhatsAppMessage())}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2.5 py-3.5 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white font-sans text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-sm"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.724-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.59 1.966 14.122.942 11.998.942c-5.437 0-9.864 4.371-9.868 9.8.001 1.814.502 3.59 1.451 5.158L2.613 21.33l5.59-1.455c.002-.001.002-.001.044-.021zM17.48 14.65c-.302-.152-1.793-.883-2.073-.984-.282-.102-.487-.152-.692.152-.205.304-.795.984-.974 1.186-.18.203-.36.228-.662.076-1.566-.783-2.584-1.378-3.611-2.148-.82-.618-1.517-1.332-1.929-2.043-.18-.305-.019-.47.132-.621.136-.137.302-.355.454-.533.151-.178.202-.304.302-.508.101-.203.05-.38-.025-.532-.075-.152-.693-1.67-.949-2.28-.25-.6-.525-.52-.722-.53-.186-.01-.399-.01-.612-.01-.213 0-.56.08-.853.406-.293.324-1.12 1.09-1.12 2.659 0 1.57 1.144 3.09 1.304 3.3 1.6 2.1 3.099 3.2 4.979 3.82.912.3 1.81.35 2.47.25.75-.11 2.29-.93 2.61-1.83.32-.9 0-1.67-.1-1.83-.1-.15-.3-.23-.6-.38z" />
              </svg>
              <span>Continue on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="py-3 px-5 border border-border/80 text-[#6C6760] hover:text-[#1A1815] hover:border-[#1A1815] text-xs font-semibold uppercase tracking-wider rounded-full transition-all cursor-pointer"
            >
              Modify Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

