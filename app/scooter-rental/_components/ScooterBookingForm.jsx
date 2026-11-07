"use client";

import { useState, useMemo } from "react";
import { countryCodes, getFlagEmoji } from "@/app/_lib/countryCodes";

const PRICE_PER_DAY_LKR = 2500;
const APPROX_USD_RATE = 300; // ~300 LKR per USD for reference

export default function ScooterBookingForm() {
  // Today and tomorrow formatted as YYYY-MM-DD
  const { todayStr, tomorrowStr } = useMemo(() => {
    const today = new Date();
    const tmrw = new Date();
    tmrw.setDate(today.getDate() + 1);
    return {
      todayStr: today.toISOString().split("T")[0],
      tomorrowStr: tmrw.toISOString().split("T")[0],
    };
  }, []);

  const [startDate, setStartDate] = useState(todayStr);
  const [endDate, setEndDate] = useState(tomorrowStr);
  const [scooterCount, setScooterCount] = useState(1); // 1, 2, or 3 max

  const [pickupTime, setPickupTime] = useState("09:00 AM");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(() => {
    return countryCodes.find((c) => c.code === "LK") || countryCodes[0];
  });
  const [localPhone, setLocalPhone] = useState("");

  const [deliveryOption, setDeliveryOption] = useState("pickup"); // "pickup" | "delivery"
  const [hotelAddress, setHotelAddress] = useState("");

  const [helmetsPerScooter, setHelmetsPerScooter] = useState(2); // 1 or 2
  const [licenseType, setLicenseType] = useState("idp"); // "idp" | "endorsed" | "national"
  const [depositOption, setDepositOption] = useState("cash"); // "cash" | "passport"
  const [needPhoneMount, setNeedPhoneMount] = useState(true);
  const [notes, setNotes] = useState("");

  const [submitted, setSubmitted] = useState(false);

  // Calculate rental duration in days
  const totalDays = useMemo(() => {
    if (!startDate || !endDate) return 1;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [startDate, endDate]);

  const totalCostLkr = totalDays * scooterCount * PRICE_PER_DAY_LKR;
  const approxTotalUsd = Math.round(totalCostLkr / APPROX_USD_RATE);
  const totalHelmets = scooterCount * helmetsPerScooter;

  // Build WhatsApp Message
  const generateWhatsAppMessage = () => {
    const fmtStart = startDate
      ? new Date(startDate + "T00:00:00").toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "Not set";

    const fmtEnd = endDate
      ? new Date(endDate + "T00:00:00").toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "Not set";

    const phoneWithDial = localPhone.trim()
      ? `${selectedCountry.dial} ${localPhone.trim()}`
      : "Not provided";

    const deliveryText =
      deliveryOption === "pickup"
        ? "Collect at Wayside Loft Scooty Rental (Yatipila Road, Mirissa)"
        : `Free Hotel Delivery: ${hotelAddress.trim() || "Mirissa Accommodation"}`;

    const licenseText =
      licenseType === "idp"
        ? "International Driving Permit (IDP)"
        : licenseType === "endorsed"
        ? "National License with Sri Lankan (AAC) Endorsement"
        : "National License (Needs Temporary Endorsement Assistance)";

    const depositText =
      depositOption === "cash"
        ? "Refundable Cash Deposit ($150 USD / 45,000 LKR)"
        : "Original Traveling Passport (Kept in Secure Hotel Safe)";

    return `*WAYSIDE LOFT SCOOTER RENTAL REQUEST*
Wayside Loft Scooty Rental, Mirissa
─────────────────────────
🛵 *Scooter Quantity:* ${scooterCount} Scooter${scooterCount > 1 ? "s" : ""} (Max 3)
📅 *Rental Period:* ${fmtStart} to ${fmtEnd} (${totalDays} Day${totalDays > 1 ? "s" : ""})
⏰ *Preferred Handover Time:* ${pickupTime}
🪖 *Complimentary Helmets:* ${totalHelmets} Helmet${totalHelmets > 1 ? "s" : ""} (${helmetsPerScooter} per scooter)
📱 *Phone Mount for GPS:* ${needPhoneMount ? "Yes, please include" : "Not needed"}

👤 *Lead Rider:* ${fullName.trim() || "Guest"}
📱 *WhatsApp/Phone:* ${phoneWithDial}
${email.trim() ? `✉️ *Email:* ${email.trim()}\n` : ""}📍 *Pickup/Delivery:* ${deliveryText}
📄 *Driver's License:* ${licenseText}
🔒 *Deposit Option:* ${depositText}

💰 *Daily Rate:* 2,500 LKR / scooter / day
💵 *Estimated Total:* ${totalCostLkr.toLocaleString()} LKR (~$${approxTotalUsd} USD)

${notes.trim() ? `📋 *Special Request:* ${notes.trim()}\n` : ""}─────────────────────────
Please confirm scooter availability and delivery/pickup schedule. Thank you!`;
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      alert("Please provide your full name.");
      return;
    }
    if (!localPhone.trim()) {
      alert("Please provide your WhatsApp or phone number.");
      return;
    }

    const message = generateWhatsAppMessage();
    const url = `https://wa.me/94760087674?text=${encodeURIComponent(message)}`;

    setSubmitted(true);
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
                Direct WhatsApp Reservation
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Instant Confirmation
              </span>
            </div>
            <h3 className="font-serif font-medium text-2xl sm:text-3xl text-[#1A1815]">
              Reserve Your Scooter in Mirissa
            </h3>
            <p className="text-xs sm:text-sm text-[#6C6760] font-sans mt-1">
              Flat rate of <strong className="text-[#1A1815]">2,500 LKR per day</strong>. Request up to 3 scooters with complimentary helmets, free hotel delivery in Mirissa, and 24/7 roadside assistance.
            </p>
          </div>

          {/* 1. Number of Scooters (Max 3) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#1A1815] font-sans">
                1. Select Number of Scooters <span className="text-rose-500">*</span>
              </label>
              <span className="text-[11px] text-[#A8895E] font-semibold font-sans">
                Limit: Max 3 Scooters
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setScooterCount(num)}
                  className={`py-3.5 px-4 rounded-2xl border text-center transition-all cursor-pointer font-sans ${
                    scooterCount === num
                      ? "border-[#C4A87A] bg-[#FAF9F5] ring-2 ring-[#C4A87A]/20 shadow-xs"
                      : "border-border/70 bg-white hover:border-[#C4A87A]/50"
                  }`}
                >
                  <span className="font-serif font-bold text-xl sm:text-2xl text-[#1A1815] block">
                    {num}
                  </span>
                  <span className="text-[11px] text-[#6C6760] block font-medium">
                    {num === 1 ? "1 Scooter" : `${num} Scooters`}
                  </span>
                  <span className="text-[10px] text-[#A8895E] font-bold block mt-0.5">
                    {(num * PRICE_PER_DAY_LKR).toLocaleString()} LKR/day
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Rental Dates & Duration */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-[#1A1815] font-sans">
                2. Rental Dates &amp; Handover Time <span className="text-rose-500">*</span>
              </label>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {totalDays} Day{totalDays > 1 ? "s" : ""} Total
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-[11px] font-medium text-[#6C6760] block mb-1">
                  Start Date (Pickup)
                </span>
                <input
                  type="date"
                  min={todayStr}
                  value={startDate}
                  onChange={(e) => {
                    setStartDate(e.target.value);
                    if (new Date(e.target.value) > new Date(endDate)) {
                      setEndDate(e.target.value);
                    }
                  }}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[rgba(26,24,21,0.15)] bg-[#FAF9F5] text-[#1A1815] font-sans text-sm focus:outline-none focus:border-[#C4A87A] focus:ring-2 focus:ring-[#C4A87A]/20 transition-all cursor-pointer"
                />
              </div>

              <div>
                <span className="text-[11px] font-medium text-[#6C6760] block mb-1">
                  End Date (Return)
                </span>
                <input
                  type="date"
                  min={startDate || todayStr}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[rgba(26,24,21,0.15)] bg-[#FAF9F5] text-[#1A1815] font-sans text-sm focus:outline-none focus:border-[#C4A87A] focus:ring-2 focus:ring-[#C4A87A]/20 transition-all cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <span className="text-[11px] font-medium text-[#6C6760] block mb-1">
                  Preferred Handover Time
                </span>
                <select
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[rgba(26,24,21,0.15)] bg-[#FAF9F5] text-[#1A1815] font-sans text-sm focus:outline-none focus:border-[#C4A87A]"
                >
                  <option value="07:00 AM">07:00 AM (Early Sunrise)</option>
                  <option value="08:00 AM">08:00 AM (Morning)</option>
                  <option value="09:00 AM">09:00 AM (Standard Morning)</option>
                  <option value="11:00 AM">11:00 AM (Mid-day)</option>
                  <option value="02:00 PM">02:00 PM (Afternoon)</option>
                  <option value="05:00 PM">05:00 PM (Sunset / Evening)</option>
                  <option value="Flexible">Flexible / Discuss on WhatsApp</option>
                </select>
              </div>

              <div>
                <span className="text-[11px] font-medium text-[#6C6760] block mb-1">
                  Helmets Needed per Scooter
                </span>
                <select
                  value={helmetsPerScooter}
                  onChange={(e) => setHelmetsPerScooter(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-[rgba(26,24,21,0.15)] bg-[#FAF9F5] text-[#1A1815] font-sans text-sm focus:outline-none focus:border-[#C4A87A]"
                >
                  <option value={2}>2 Helmets (Rider &amp; Pillion) - Free</option>
                  <option value={1}>1 Helmet (Solo Rider) - Free</option>
                </select>
              </div>
            </div>
          </div>

          {/* 3. Rider Details */}
          <div className="space-y-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1815] font-sans">
              3. Lead Rider Details <span className="text-rose-500">*</span>
            </label>

            <div>
              <input
                type="text"
                placeholder="Full Name (as in Passport / License)"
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
                  Confirmation and delivery tracking sent directly via WhatsApp.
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

          {/* 4. Delivery & Location Choice */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1815] mb-2.5 font-sans">
              4. Pickup &amp; Delivery Option
            </label>
            <div className="space-y-2.5 font-sans">
              <label className="flex items-center gap-3 p-3.5 rounded-xl border border-[rgba(26,24,21,0.12)] bg-[#FAF9F5]/70 cursor-pointer hover:border-[#C4A87A]/50 transition-colors">
                <input
                  type="radio"
                  name="deliveryOption"
                  checked={deliveryOption === "pickup"}
                  onChange={() => setDeliveryOption("pickup")}
                  className="accent-[#C4A87A] w-4 h-4 cursor-pointer"
                />
                <div className="text-xs sm:text-sm">
                  <span className="font-semibold text-[#1A1815] block">
                    Collect at Wayside Loft Scooty Rental
                  </span>
                  <span className="text-[#6C6760] text-[11px] block">
                    Located on Yatipila Road, Mirissa (5-min walk from Mirissa Beach).
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-[rgba(26,24,21,0.12)] bg-[#FAF9F5]/70 cursor-pointer hover:border-[#C4A87A]/50 transition-colors">
                <input
                  type="radio"
                  name="deliveryOption"
                  checked={deliveryOption === "delivery"}
                  onChange={() => setDeliveryOption("delivery")}
                  className="accent-[#C4A87A] w-4 h-4 mt-0.5 cursor-pointer"
                />
                <div className="flex-1 text-xs sm:text-sm">
                  <span className="font-semibold text-[#1A1815] block">
                    Free Hotel / Villa Delivery in Mirissa
                  </span>
                  <span className="text-[#6C6760] text-[11px] block">
                    We will bring the scooter(s) directly to your hotel or guest house in Mirissa.
                  </span>
                  {deliveryOption === "delivery" && (
                    <input
                      type="text"
                      placeholder="Enter Hotel / Villa Name & Address in Mirissa"
                      value={hotelAddress}
                      onChange={(e) => setHotelAddress(e.target.value)}
                      className="mt-2.5 w-full px-3 py-2 rounded-lg border border-[rgba(26,24,21,0.15)] bg-white text-[#1A1815] text-xs focus:outline-none focus:border-[#C4A87A]"
                    />
                  )}
                </div>
              </label>
            </div>
          </div>

          {/* 5. License & Deposit Information */}
          <div className="bg-[#FAF9F5] rounded-2xl p-4 sm:p-5 border border-border/60 space-y-4 font-sans text-xs">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1A1815] block">
              5. Driving License &amp; Security Deposit
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-[#6C6760] font-medium block mb-1">
                  Driver&apos;s License Status:
                </span>
                <select
                  value={licenseType}
                  onChange={(e) => setLicenseType(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[rgba(26,24,21,0.15)] bg-white text-[#1A1815] text-xs focus:outline-none focus:border-[#C4A87A]"
                >
                  <option value="idp">International Driving Permit (IDP)</option>
                  <option value="endorsed">National License + Sri Lankan (AAC) Endorsement</option>
                  <option value="national">National Driving License (Need Assistance)</option>
                </select>
              </div>

              <div>
                <span className="text-[#6C6760] font-medium block mb-1">
                  Security Deposit Preference:
                </span>
                <select
                  value={depositOption}
                  onChange={(e) => setDepositOption(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[rgba(26,24,21,0.15)] bg-white text-[#1A1815] text-xs focus:outline-none focus:border-[#C4A87A]"
                >
                  <option value="cash">Refundable Cash Deposit ($150 USD / 45,000 LKR)</option>
                  <option value="passport">Original Passport (Held securely in hotel safe)</option>
                </select>
              </div>
            </div>

            {/* Extras */}
            <div className="pt-2 border-t border-border/40 flex items-center justify-between flex-wrap gap-2">
              <label className="flex items-center gap-2 cursor-pointer text-[#1A1815]">
                <input
                  type="checkbox"
                  checked={needPhoneMount}
                  onChange={(e) => setNeedPhoneMount(e.target.checked)}
                  className="accent-[#C4A87A] w-4 h-4 rounded"
                />
                <span>Include Mobile Phone Holder for GPS Navigation</span>
              </label>
              <span className="text-[11px] text-emerald-700 font-semibold">Free Perk</span>
            </div>

            <div>
              <textarea
                rows={2}
                placeholder="Any special requests or arrival notes?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[rgba(26,24,21,0.15)] bg-white text-[#1A1815] font-sans text-xs focus:outline-none focus:border-[#C4A87A] placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Price Breakdown Card */}
          <div className="bg-[#0E0D0B] text-white rounded-2xl p-5 sm:p-6 space-y-3 font-sans">
            <div className="flex items-center justify-between text-xs text-[#B0A99F] pb-2 border-b border-white/10">
              <span>Rental Calculation</span>
              <span className="text-[#E8D9BE]">Wayside Loft Official Rate</span>
            </div>

            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-white/80">
                  {scooterCount} Scooter{scooterCount > 1 ? "s" : ""} × {totalDays} Day{totalDays > 1 ? "s" : ""} @ 2,500 LKR
                </span>
                <span className="font-semibold text-white">
                  {totalCostLkr.toLocaleString()} LKR
                </span>
              </div>

              <div className="flex justify-between text-white/70">
                <span>{totalHelmets} Certified Sanitized Helmets</span>
                <span className="text-emerald-400 font-medium">FREE</span>
              </div>

              <div className="flex justify-between text-white/70">
                <span>Mirissa Area Hotel Delivery &amp; Pickup</span>
                <span className="text-emerald-400 font-medium">FREE</span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs text-[#B0A99F] block">Total Estimated Cost</span>
                <span className="text-[11px] text-emerald-400">
                  Approx. ${approxTotalUsd} USD • Pay on delivery
                </span>
              </div>
              <div className="text-right">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-[#E8D9BE]">
                  {totalCostLkr.toLocaleString()}{" "}
                  <span className="text-xs font-sans font-normal text-white/70">LKR</span>
                </span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="space-y-3 pt-2">
            <button
              type="submit"
              className="w-full py-4 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white font-sans text-xs sm:text-sm font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-md flex items-center justify-center gap-3 cursor-pointer group"
            >
              <svg className="w-5 h-5 fill-current transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.724-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.59 1.966 14.122.942 11.998.942c-5.437 0-9.864 4.371-9.868 9.8.001 1.814.502 3.59 1.451 5.158L2.613 21.33l5.59-1.455c.002-.001.002-.001.044-.021zM17.48 14.65c-.302-.152-1.793-.883-2.073-.984-.282-.102-.487-.152-.692.152-.205.304-.795.984-.974 1.186-.18.203-.36.228-.662.076-1.566-.783-2.584-1.378-3.611-2.148-.82-.618-1.517-1.332-1.929-2.043-.18-.305-.019-.47.132-.621.136-.137.302-.355.454-.533.151-.178.202-.304.302-.508.101-.203.05-.38-.025-.532-.075-.152-.693-1.67-.949-2.28-.25-.6-.525-.52-.722-.53-.186-.01-.399-.01-.612-.01-.213 0-.56.08-.853.406-.293.324-1.12 1.09-1.12 2.659 0 1.57 1.144 3.09 1.304 3.3 1.6 2.1 3.099 3.2 4.979 3.82.912.3 1.81.35 2.47.25.75-.11 2.29-.93 2.61-1.83.32-.9 0-1.67-.1-1.83-.1-.15-.3-.23-.6-.38z" />
              </svg>
              <span>Request Scooter via WhatsApp</span>
            </button>
            <p className="text-center text-[11px] text-[#6C6760] font-sans">
              ⚡ Quick confirmation • No advance card payment required • Pay in cash on delivery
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
                Scooter Request Prepared!
              </h4>
              <p className="text-xs text-[#6C6760]">
                If WhatsApp didn’t open automatically, click the button below to message Wayside Loft Scooty Rental.
              </p>
            </div>
          </div>

          {/* Request summary */}
          <div className="bg-[#FAF9F5] rounded-2xl p-5 border border-border/60 space-y-3 text-xs sm:text-sm">
            <h5 className="font-serif font-semibold text-sm text-[#1A1815] pb-2 border-b border-border/40">
              Rental Summary
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-[#6C6760] block text-[11px] uppercase tracking-wider font-medium">Lead Rider</span>
                <span className="text-[#1A1815] font-semibold">{fullName}</span>
              </div>
              <div>
                <span className="text-[#6C6760] block text-[11px] uppercase tracking-wider font-medium">Rental Period</span>
                <span className="text-[#1A1815] font-semibold">{startDate} to {endDate} ({totalDays} Days)</span>
              </div>
              <div>
                <span className="text-[#6C6760] block text-[11px] uppercase tracking-wider font-medium">Vehicles</span>
                <span className="text-[#1A1815] font-semibold">
                  {scooterCount} Scooter{scooterCount > 1 ? "s" : ""} &amp; {totalHelmets} Helmets
                </span>
              </div>
              <div>
                <span className="text-[#6C6760] block text-[11px] uppercase tracking-wider font-medium">Estimated Total</span>
                <span className="text-[#A8895E] font-bold text-base">
                  {totalCostLkr.toLocaleString()} LKR (~${approxTotalUsd} USD)
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[#6C6760] block text-[11px] uppercase tracking-wider font-medium">Handover Location</span>
                <span className="text-[#1A1815]">
                  {deliveryOption === "pickup"
                    ? "Wayside Loft Scooty Rental (Yatipila Road, Mirissa)"
                    : `Hotel Delivery: ${hotelAddress || "Mirissa Accommodation"}`}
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

