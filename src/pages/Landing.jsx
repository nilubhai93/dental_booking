import { useState } from "react";

/* ─────────── DATA ─────────── */
const features = [
  { icon: "🔍", title: "Find Nearby Clinics", desc: "Discover dental clinics with live rate charts and real-time price comparisons.", borderColor: "#0d9488", iconBg: "bg-teal-50", link: "/search" },
  { icon: "⚡", title: "Urgent Appointments", desc: "One-click urgent booking — nearest available dentist within 1–3 hours.", borderColor: "#f59e0b", iconBg: "bg-amber-50", link: "/dashboard" },
  { icon: "🧪", title: "Dental Lab Tests", desc: "Book OPG X-rays, CBCT scans, biopsies from verified diagnostic centres.", borderColor: "#8b5cf6", iconBg: "bg-violet-50", link: "/pathology" },
  { icon: "📹", title: "Online Video Consult", desc: "Consult a dentist from home — video calls, e-prescriptions, follow-ups.", borderColor: "#06b6d4", iconBg: "bg-cyan-50", link: "/online-visit" },
];

const steps = [
  { n: "1", icon: "🔎", title: "Search & Compare", desc: "Enter your city or treatment. View real-time pricing from verified clinics and compare." },
  { n: "2", icon: "📅", title: "Pick a Slot", desc: "Choose a date and time. Instant confirmation — no waiting, no phone calls." },
  { n: "3", icon: "😁", title: "Get Treated", desc: "Visit the clinic and receive care. Leave a review to help other patients." },
];

const treatments = [
  { name: "General Dentistry", items: "Consultation, Cleaning, X-Ray", price: "From ₹200", bg: "bg-teal-50", color: "text-teal-700" },
  { name: "Orthodontics", items: "Braces, Aligners, Retainers", price: "From ₹8,000", bg: "bg-blue-50", color: "text-blue-700" },
  { name: "Cosmetic", items: "Whitening, Veneers, Bonding", price: "From ₹1,500", bg: "bg-violet-50", color: "text-violet-700" },
  { name: "Oral Surgery", items: "Extraction, Implants", price: "From ₹500", bg: "bg-rose-50", color: "text-rose-700" },
  { name: "Pediatric", items: "Kids Cleaning, Fluoride", price: "From ₹300", bg: "bg-amber-50", color: "text-amber-700" },
  { name: "Endodontics", items: "Root Canal Treatment", price: "From ₹2,500", bg: "bg-green-50", color: "text-green-700" },
];

const testimonials = [
  { stars: "★★★★★", text: "Found a great clinic near my office in 2 minutes. Price comparison saved me nearly ₹3,000 on my root canal. Brilliant!", name: "Priya Rao", city: "Bengaluru · Root Canal", initials: "PR", avatarClass: "from-teal-500 to-emerald-500" },
  { stars: "★★★★★", text: "Had a dental emergency at 9 PM. Within 90 minutes I was at a dentist's chair. The urgent booking feature is a lifesaver.", name: "Arjun Kumar", city: "Mumbai · Emergency", initials: "AK", avatarClass: "from-violet-500 to-purple-700" },
  { stars: "★★★★☆", text: "Online video consultation for my son was smooth. The dentist was patient, gave an e-prescription and recommended a follow-up clinic.", name: "Sunita Mehta", city: "Delhi · Video Consult", initials: "SM", avatarClass: "from-amber-400 to-amber-600" },
];

const stats = [
  { val: "500+", key: "Clinics" },
  { val: "1.2K+", key: "Dentists" },
  { val: "50K+", key: "Bookings" },
  { val: "4.8★", key: "Rating" },
];

const TAGS = ["Root Canal", "Whitening", "Braces", "Implants"];

/* ─────────── COMPONENT ─────────── */
export default function Landing() {
  const [query, setQuery] = useState("");

  const doSearch = () => {
    if (query.trim()) window.location.href = `/search?q=${encodeURIComponent(query)}`;
  };

  return (
    <div className="font-sans bg-white text-slate-900 leading-relaxed overflow-x-hidden antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap');
        body { font-family: 'DM Sans', sans-serif; }
        h1,h2,h3,h4,h5 { font-family: 'Sora', sans-serif; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes blink { 0%,100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.4); opacity: .5; } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .anim-1 { animation: slideUp .55s .05s ease-out both; }
        .anim-2 { animation: slideUp .55s .15s ease-out both; }
        .anim-3 { animation: slideUp .55s .25s ease-out both; }
        .anim-4 { animation: slideUp .55s .35s ease-out both; }
        .anim-5 { animation: slideUp .55s .45s ease-out both; }
        .float-card { animation: float 4s ease-in-out infinite; }
        .dot-blink { animation: blink 2s ease-in-out infinite; }
        .mobile-menu-anim { animation: slideDown .2s ease-out; }
        .steps-line::after {
          content: ''; position: absolute; top: 38px;
          left: calc(16.6% + 16px); right: calc(16.6% + 16px);
          height: 2px; background: linear-gradient(90deg,#0d9488,#10b981);
          opacity: .18; z-index: 0;
        }
        .feat-more { opacity: 0; transition: opacity .18s; }
        .feat-card:hover .feat-more { opacity: 1; }
        .feat-card:hover { border-color: #0d9488; transform: translateY(-4px); box-shadow: 0 12px 36px rgba(13,148,136,.1); }
        .treat-card:hover { border-color: #0d9488; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(13,148,136,.08); }
        .step-card:hover { box-shadow: 0 8px 28px rgba(13,148,136,.09); }
        .hero-gradient { background: linear-gradient(140deg, #042f2e 0%, #0d9488 50%, #059669 100%); }
        .doc-inner-gradient { background: #0f172a; }
        .urgent-gradient { background: linear-gradient(135deg,#dc2626,#ea580c); }
      `}</style>



      {/* ════ HERO ════ */}
      <section className="hero-gradient text-white pt-[60px] px-5 pb-0 relative overflow-hidden">
        {/* Blobs */}
        <div className="absolute -top-[60px] -left-[60px] w-80 h-80 bg-white/[0.06] rounded-full blur-[50px] pointer-events-none" />
        <div className="absolute bottom-10 -right-10 w-[400px] h-[400px] bg-emerald-500/[0.14] rounded-full blur-[60px] pointer-events-none" />

        <div className="max-w-[1200px] mx-auto flex items-end gap-10 relative z-10">
          {/* Left */}
          <div className="flex-1 min-w-0 pb-[72px] max-sm:pb-0">
            <div className="anim-1 inline-flex items-center gap-[7px] bg-white/[0.12] border border-white/[0.22] px-[13px] py-[5px] rounded-full text-xs font-medium mb-[18px] backdrop-blur-sm">
              <span className="dot-blink w-[7px] h-[7px] rounded-full bg-green-400 inline-block flex-shrink-0" />
              Now serving 50+ cities across India
            </div>

            <h1 className="anim-2 font-extrabold leading-[1.08] tracking-[-1.5px] mb-4 text-[clamp(32px,6vw,56px)]">
              Your Smile,<br />
              <span className="text-amber-400">Booked in Seconds.</span>
            </h1>

            <p className="anim-3 text-base text-white/[0.78] max-w-[460px] leading-[1.7] mb-7">
              Compare dental treatment prices in real time, book instant
              appointments, or consult a dentist online — all from one trusted platform.
            </p>

            {/* Search */}
            <div className="anim-4 bg-white rounded-[14px] p-[6px] flex gap-2 items-center shadow-[0_16px_48px_rgba(0,0,0,0.22)] max-w-[540px] max-sm:max-w-full">
              <div className="flex-1 min-w-0 flex items-center gap-[9px] bg-slate-50 rounded-[9px] px-3 h-[42px]">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search treatment or clinic…"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && doSearch()}
                  className="border-none bg-transparent outline-none w-full text-sm text-slate-900 placeholder-slate-400"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                />
              </div>
              <button
                onClick={doSearch}
                className="bg-teal-600 hover:bg-teal-700 text-white border-none h-[42px] px-[18px] rounded-[9px] font-bold text-sm cursor-pointer whitespace-nowrap flex-shrink-0 transition-colors"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                Search →
              </button>
            </div>

            {/* Tags */}
            <div className="anim-5 flex flex-wrap gap-[7px] mt-[14px]">
              {TAGS.map(t => (
                <span
                  key={t}
                  onClick={() => setQuery(t)}
                  className="bg-white/10 border border-white/20 text-white/[0.88] px-3 py-1 rounded-full text-xs cursor-pointer hover:bg-white/20 transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Mobile Stats Bar */}
            <div className="anim-5 md:hidden grid grid-cols-4 bg-white/10 border border-white/[0.15] rounded-[14px] px-4 py-[14px] mt-6">
              {stats.map((s, i) => (
                <div key={s.key} className={`text-center ${i < stats.length - 1 ? 'border-r border-white/[0.12]' : ''} px-2`}>
                  <span className="block font-extrabold text-lg text-amber-400" style={{ fontFamily: 'Sora, sans-serif' }}>{s.val}</span>
                  <div className="text-[10px] text-white/55 mt-0.5">{s.key}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Floating Stats Card (desktop only) */}
          <div className="hidden md:block flex-none w-[280px] pb-14">
            <div className="float-card anim-4 bg-white/10 backdrop-blur-xl border border-white/[0.18] rounded-[22px] p-[26px]">
              <div className="text-[11px] text-white/60 text-center mb-[18px] font-medium tracking-[0.6px] uppercase">Trusted Across India</div>
              <div className="grid grid-cols-2 gap-[14px]">
                {stats.map(s => (
                  <div key={s.key} className="text-center">
                    <span className="block font-extrabold text-[26px] text-amber-400" style={{ fontFamily: 'Sora, sans-serif' }}>{s.val}</span>
                    <div className="text-[11px] text-white/55 mt-0.5">{s.key}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Wave */}
        <svg className="block w-full leading-none relative z-10 -mb-px" viewBox="0 0 1440 64" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 24 C240 56 480 56 720 32 C960 8 1200 8 1440 40 L1440 64 L0 64 Z" fill="#ffffff" />
        </svg>
      </section>

      {/* ════ FEATURES ════ */}
      <section className="py-[72px] max-sm:py-[52px]">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center mb-11">
            <span className="inline-block bg-teal-50 text-teal-600 text-xs font-semibold px-[13px] py-1 rounded-full mb-[10px] tracking-[0.3px]">What We Offer</span>
            <h2 className="font-extrabold text-slate-900 tracking-[-0.8px] mb-[10px] leading-[1.2] text-[clamp(22px,4vw,36px)]">Everything You Need for Dental Care</h2>
            <p className="text-slate-500 text-[15px] max-w-[500px] mx-auto leading-[1.65]">From finding a clinic to consulting online — DentalBook brings all dental services to your fingertips.</p>
          </div>

          <div className="grid grid-cols-4 gap-[18px] max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-3">
            {features.map(f => (
              <a
                key={f.title}
                href={f.link}
                className="feat-card bg-white border-[1.5px] border-slate-200 rounded-[18px] p-6 cursor-pointer block transition-all duration-200 no-underline max-sm:flex max-sm:gap-4 max-sm:items-start"
                style={{ borderTopColor: f.borderColor, borderTopWidth: 3, borderLeftColor: f.borderColor }}
              >
                <div className={`${f.iconBg} w-[50px] h-[50px] rounded-[13px] flex items-center justify-center text-2xl mb-4 max-sm:mb-0 flex-shrink-0`}>{f.icon}</div>
                <div className="max-sm:flex-1">
                  <h3 className="text-[15px] font-bold text-slate-900 mb-[7px]">{f.title}</h3>
                  <p className="text-[13px] text-slate-500 leading-[1.6]">{f.desc}</p>
                  <span className="feat-more inline-flex items-center gap-[3px] text-teal-600 text-xs font-semibold mt-3 max-sm:hidden">Explore →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ════ HOW IT WORKS ════ */}
      <section className="bg-slate-50 py-[72px] max-sm:py-[52px]">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center mb-11">
            <span className="inline-block bg-teal-50 text-teal-600 text-xs font-semibold px-[13px] py-1 rounded-full mb-[10px]">How It Works</span>
            <h2 className="font-extrabold text-slate-900 tracking-[-0.8px] mb-[10px] leading-[1.2] text-[clamp(22px,4vw,36px)]">Book an Appointment in 3 Steps</h2>
            <p className="text-slate-500 text-[15px] max-w-[500px] mx-auto leading-[1.65]">Simple, fast, and transparent. No hidden charges, no confusion.</p>
          </div>

          <div className="grid grid-cols-3 gap-7 relative steps-line max-sm:grid-cols-1 max-sm:gap-3">
            {steps.map(s => (
              <div
                key={s.n}
                className="step-card bg-white border-[1.5px] border-slate-200 rounded-[18px] p-[26px] px-5 text-center relative z-10 transition-shadow duration-200 max-sm:flex max-sm:gap-4 max-sm:items-start max-sm:text-left max-sm:p-5"
              >
                <div className="max-sm:flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 text-white font-extrabold text-base flex items-center justify-center mx-auto mb-[14px] max-sm:mx-0 max-sm:mb-0" style={{ fontFamily: 'Sora, sans-serif' }}>{s.n}</div>
                  <div className="text-[26px] mb-[10px] max-sm:hidden">{s.icon}</div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-[7px]">{s.title}</h3>
                  <p className="text-[13px] text-slate-500 leading-[1.6]">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ TREATMENTS ════ */}
      <section className="py-[72px] max-sm:py-[52px]">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center mb-11">
            <span className="inline-block bg-teal-50 text-teal-600 text-xs font-semibold px-[13px] py-1 rounded-full mb-[10px]">Treatment Categories</span>
            <h2 className="font-extrabold text-slate-900 tracking-[-0.8px] mb-[10px] leading-[1.2] text-[clamp(22px,4vw,36px)]">Compare Treatment Rates</h2>
            <p className="text-slate-500 text-[15px] max-w-[500px] mx-auto leading-[1.65]">View live pricing across clinics and find the best deal for every treatment.</p>
          </div>

          <div className="grid grid-cols-3 gap-[14px] max-md:grid-cols-2 max-[380px]:grid-cols-1">
            {treatments.map(t => (
              <div key={t.name} className="treat-card bg-white border-[1.5px] border-slate-200 rounded-[15px] p-[18px] cursor-pointer transition-all duration-200 max-sm:p-[14px]">
                <span className={`inline-block ${t.bg} ${t.color} px-[10px] py-[3px] rounded-full text-[11px] font-semibold mb-[7px]`}>{t.name}</span>
                <p className="text-xs text-slate-500">{t.items}</p>
                <div className="text-xs font-semibold text-teal-600 mt-[7px]">{t.price}</div>
                <a href="/search" className="text-xs font-semibold text-teal-600 mt-1 inline-block hover:underline no-underline">View prices →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ TESTIMONIALS ════ */}
      <section className="py-[72px] max-sm:py-[52px]" style={{ background: 'linear-gradient(140deg,#f0fdfa,#ecfdf5)' }}>
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center mb-11">
            <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-[13px] py-1 rounded-full mb-[10px]">Patient Reviews</span>
            <h2 className="font-extrabold text-slate-900 tracking-[-0.8px] mb-[10px] leading-[1.2] text-[clamp(22px,4vw,36px)]">Real Stories, Real Smiles</h2>
            <p className="text-slate-500 text-[15px] max-w-[500px] mx-auto leading-[1.65]">Over 50,000 patients have booked through DentalBook. Here's what they say.</p>
          </div>

          <div className="grid grid-cols-3 gap-[18px] max-md:grid-cols-2 max-sm:grid-cols-1">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`bg-white border-[1.5px] border-green-100 rounded-[18px] p-6 ${i === 2 ? 'max-md:hidden max-sm:block' : ''}`}
              >
                <div className="text-amber-400 text-sm tracking-[1px] mb-3">{t.stars}</div>
                <p className="text-[13px] text-gray-700 leading-[1.7] mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-[10px]">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarClass} flex items-center justify-center font-bold text-sm text-white flex-shrink-0`} style={{ fontFamily: 'Sora, sans-serif' }}>{t.initials}</div>
                  <div>
                    <div className="text-[13px] font-semibold text-slate-900">{t.name}</div>
                    <div className="text-[11px] text-slate-500 mt-px">{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ DOCTOR CTA ════ */}
      <section className="py-14 max-sm:py-10">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="doc-inner-gradient rounded-[24px] p-12 flex items-center gap-10 relative overflow-hidden max-md:flex-col max-md:items-start max-md:gap-6 max-md:p-9 max-sm:p-5 max-sm:rounded-[18px]"
            style={{ background: '#0f172a' }}>
            {/* Glow */}
            <div className="absolute -top-[50px] -right-[50px] w-[260px] h-[260px] rounded-full blur-[40px] pointer-events-none" style={{ background: 'rgba(13,148,136,0.14)' }} />

            <div className="flex-1 relative">
              <div className="inline-flex items-center gap-[6px] bg-teal-900/50 border border-teal-600/30 text-emerald-400 px-3 py-1 rounded-full text-xs font-medium mb-3">
                For Healthcare Professionals
              </div>
              <h2 className="font-extrabold text-white mb-2 tracking-[-0.4px] leading-[1.2] text-[clamp(20px,3vw,26px)]">Are You a Dentist or Clinic Owner?</h2>
              <p className="text-white/[0.58] text-sm">List your practice on DentalBook to reach thousands of patients searching in your area. Free to get started.</p>
            </div>

            <div className="flex gap-[10px] flex-wrap flex-shrink-0 relative max-sm:w-full">
              <button className="bg-white text-slate-900 border-none px-[22px] py-[11px] rounded-full font-bold text-[13px] cursor-pointer whitespace-nowrap transition-all hover:-translate-y-px hover:shadow-lg max-sm:flex-1 max-sm:text-center" style={{ fontFamily: 'Sora, sans-serif' }}>
                Register Your Clinic →
              </button>
              <button className="bg-transparent text-white border-[1.5px] border-white/[0.22] px-[22px] py-[11px] rounded-full font-semibold text-[13px] cursor-pointer whitespace-nowrap hover:bg-white/[0.07] transition-colors max-sm:flex-1" style={{ fontFamily: 'Sora, sans-serif' }}>
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ════ URGENT CTA ════ */}
      <section className="pb-[72px] max-sm:pb-[52px]">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="urgent-gradient rounded-[24px] py-14 px-10 text-center relative overflow-hidden max-sm:py-10 max-sm:px-5 max-sm:rounded-[18px]">
            <div className="absolute -top-[60px] -right-[60px] w-[260px] h-[260px] bg-white/[0.07] rounded-full blur-[30px] pointer-events-none" />
            <div className="relative z-10">
              <div className="text-[40px] mb-[10px]">🚨</div>
              <h2 className="font-extrabold text-white tracking-[-0.5px] mb-[10px] leading-[1.2] text-[clamp(22px,4vw,34px)]">Need a Dentist Right Now?</h2>
              <p className="text-white/80 text-[15px] max-w-[460px] mx-auto mb-[26px]">Our Urgent Appointment system matches you with the nearest available dentist within 1–3 hours, guaranteed.</p>
              <a
                href="/dashboard"
                className="inline-block bg-white text-red-600 border-none px-[30px] py-[13px] rounded-full font-bold text-sm cursor-pointer shadow-[0_4px_18px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 hover:shadow-[0_8px_26px_rgba(0,0,0,0.25)] transition-all no-underline max-sm:block max-sm:w-full"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                Book Urgent Appointment
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ════ FOOTER ════ */}
      <footer className="bg-[#0f172a] text-white pt-14 pb-7 max-sm:pt-11 max-sm:pb-6">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-9 mb-10 max-md:grid-cols-2 max-md:gap-7 max-sm:grid-cols-2 max-sm:gap-6">
            {/* Brand */}
            <div className="max-md:col-span-2">
              <div className="flex items-center gap-[9px]">
                <div className="w-9 h-9 rounded-[9px] bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center text-white font-bold text-base flex-shrink-0" style={{ fontFamily: 'Sora, sans-serif' }}>D</div>
                <span className="font-bold text-[17px] text-white whitespace-nowrap" style={{ fontFamily: 'Sora, sans-serif' }}>Dental<em className="text-teal-400 not-italic">Book</em></span>
              </div>
              <p className="text-slate-500 text-[13px] leading-[1.7] mt-[10px] max-w-[220px] max-md:max-w-full">Your one-stop platform for dental care — find clinics, compare prices, and book instantly across India.</p>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-[10px] font-semibold uppercase tracking-[1px] text-slate-500 mb-[14px]" style={{ fontFamily: 'Sora, sans-serif' }}>Services</h4>
              {["Find Clinics", "Lab Tests", "Online Consult", "Urgent Care"].map(l => (
                <a key={l} href="#" className="block text-[13px] text-slate-400 hover:text-teal-500 mb-2 transition-colors no-underline">{l}</a>
              ))}
            </div>

            {/* Company */}
            <div>
              <h4 className="text-[10px] font-semibold uppercase tracking-[1px] text-slate-500 mb-[14px]" style={{ fontFamily: 'Sora, sans-serif' }}>Company</h4>
              {["About Us", "Contact", "Careers", "Blog"].map(l => (
                <span key={l} className="block text-[13px] text-slate-400 hover:text-teal-500 mb-2 cursor-pointer transition-colors">{l}</span>
              ))}
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-[10px] font-semibold uppercase tracking-[1px] text-slate-500 mb-[14px]" style={{ fontFamily: 'Sora, sans-serif' }}>Legal</h4>
              {["Privacy Policy", "Terms of Service", "HIPAA Compliance", "Refund Policy"].map(l => (
                <span key={l} className="block text-[13px] text-slate-400 hover:text-teal-500 mb-2 cursor-pointer transition-colors">{l}</span>
              ))}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-5 flex items-center justify-between flex-wrap gap-[10px] max-sm:flex-col max-sm:items-start max-sm:gap-3">
            <p className="text-xs text-slate-500">© 2026 Dental Book. All rights reserved. Made with ❤️ in India.</p>
            <div className="flex gap-2">
              {["𝕏", "in", "fb"].map(s => (
                <div key={s} className="w-8 h-8 rounded-[7px] bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-teal-600 hover:text-white cursor-pointer text-xs font-bold transition-all">{s}</div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}