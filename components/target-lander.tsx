"use client"

import { useState } from "react"

// ─────────────────────────────────────────────────────────────
//  QUICK SETUP — edit these two values
// ─────────────────────────────────────────────────────────────
const AFFILIATE_LINK = "https://linkthem.net/?offer_id=4347&aff_id=26188"

const GREEN = "#0E7A3A"
const INK = "#111213"
const SLATE = "#1e293b"
const MUTED = "#475569"
const EVERGREEN = "#1E5B3E"

const STEPS = [
  {
    t: "Click claim my gift card",
    d: "Start your application — it takes seconds.",
    icon: "M9 9l10.5 3.5-4.5 2-2 4.5L9 9z M4 4l1.5 1.5 M4 9h2 M9 4v2",
  },
  { t: "Enter your email", d: "Quick 30-second signup process.", icon: "M3 7l9 6 9-6 M3.5 5.5h17v13h-17z" },
  {
    t: "Complete the survey",
    d: "Share your shopping preferences.",
    icon: "M5 6a2 2 0 012-2h10a2 2 0 012 2v13a2 2 0 01-2 2H7a2 2 0 01-2-2V6z M9 10h6 M9 14h6",
  },
  {
    t: "Complete 4-5 deals",
    d: "Simple tasks like app downloads & trials.",
    icon: "M3 10h18v9a2 2 0 01-2 2H5a2 2 0 01-2-2v-9z M12 10v11 M3 14h18 M12 10c-2.5 0-4-1.2-4-2.8C8 5.5 10 5 12 7c2-2 4-1.5 4 .2 0 1.6-1.5 2.8-4 2.8z",
  },
  {
    t: "Receive your $500 gift card",
    d: "Delivered straight to your inbox — just in time for Christmas.",
    icon: "M8 21h8 M12 17v4 M7 4h10v5a5 5 0 01-10 0V4z M7 6H4v1a4 4 0 004 4 M17 6h3v1a4 4 0 01-4 4",
  },
]

const CATEGORIES = [
  {
    t: "Books",
    d: "Bestsellers, fiction, and kids books.",
    icon: "M5 5h6a2 2 0 012 2v12H7a2 2 0 00-2 2z M19 5h-6a2 2 0 00-2 2v12h6a2 2 0 012 2z",
  },
  {
    t: "eReaders",
    d: "NOOK devices, cases, and accessories.",
    icon: "M7 3h10a1 1 0 011 1v16a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z M9 17h6",
  },
  {
    t: "Toys",
    d: "Games, puzzles, and building sets.",
    icon: "M8 8h3V5h2v3h3v2h-3v3h-2v-3H8z M6 15h12v4H6z",
  },
  {
    t: "Gifts",
    d: "Journals, candles, and gift sets.",
    icon: "M4 10h16v9H4z M4 10V8h16v2 M12 8v11 M12 8c-2 0-3-2-2-3s3 1 2 3c1 0 3-2 2-3s-2 3-2 3",
  },
]

const FAQS = [
  {
    q: "What are deals?",
    a: "Simple tasks like app downloads, surveys, or trial subscriptions. Each deal is straightforward and designed to be completed quickly.",
  },
  {
    q: "How many deals do I need to complete?",
    a: "Complete 4-5 deals to receive your $500 gift card. The more deals you complete, the faster you can receive your gift card.",
  },
  {
    q: "How long do they take?",
    a: "Typically 10-20 minutes per deal. Most users complete all required deals within a few hours spread across a day or two.",
  },
  {
    q: "When will I receive my gift card?",
    a: "Once all required deals are verified as complete, your gift card will be delivered to you via email.",
  },
  {
    q: "Where can I use my Barnes & Noble gift card?",
    a: "You can use your Barnes & Noble gift card at Barnes & Noble stores or online at BN.com.",
  },
]

const AVATARS = [
  { src: "/avatars/target-shopper-1.jpg", alt: "Young woman with long wavy brown hair in a black top", position: "center 18%" },
  { src: "/avatars/target-shopper-2.jpg", alt: "Smiling young woman with long brown hair and sunglasses on her head", position: "center 28%" },
  { src: "/avatars/target-shopper-3.jpg", alt: "Young woman with long dark hair in an olive jacket", position: "center 16%" },
]

function Icon({ d, className = "w-6 h-6", color = GREEN }: { d: string; className?: string; color?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {d.split(" M").map((p, i) => (
        <path key={i} d={(i === 0 ? "" : "M") + p} />
      ))}
    </svg>
  )
}

function CTAButton({
  children,
  dark = false,
  large = false,
}: {
  children: React.ReactNode
  dark?: boolean
  large?: boolean
}) {
  return (
    <a
      href={AFFILIATE_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`cta-btn group inline-flex items-center gap-2 rounded-full font-black ${
        large ? "px-9 py-4 text-lg" : "px-7 py-3.5 text-base"
      }`}
      style={{ backgroundColor: GREEN, color: "#FFFFFF", border: `2px solid ${GREEN}` }}
    >
      {children}
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  )
}

// ─────────────────────────────────────────────────────────────
//  TIMELINE ROW — layout component.
//  To change step titles/descriptions, edit the STEPS array above.
// ─────────────────────────────────────────────────────────────
function TimelineRow({ step, index }: { step: (typeof STEPS)[number]; index: number }) {
  const leftSide = index % 2 === 0

  return (
    <div className="relative grid grid-cols-[2.25rem_1fr] md:grid-cols-[1fr_2.75rem_1fr] gap-x-2.5 md:gap-x-6 items-center pb-2 md:pb-2.5 last:pb-0">
      {/* ghost step number — fills the side opposite the card */}
      <div
        className={`hidden md:flex items-center ${leftSide ? "md:order-3 justify-start" : "md:order-1 justify-end"}`}
        aria-hidden="true"
      >
        <span className="font-black text-6xl lg:text-7xl leading-none select-none" style={{ color: "#D7EBDE" }}>
          0{index + 1}
        </span>
      </div>

      {/* node */}
      <div className="order-1 md:order-2 flex justify-center self-start md:self-center pt-1 md:pt-0">
          <div className="t-node w-8 h-8 rounded-full flex items-center justify-center font-black text-xs z-10">
          {index + 1}
        </div>
      </div>

      {/* card */}
      <div
        className={`t-card order-2 rounded-xl p-3 bg-white border border-gray-200 shadow-sm ${
          leftSide ? "md:order-1" : "md:order-3"
        }`}
      >
        <div className={`flex items-start gap-2.5 ${leftSide ? "md:flex-row-reverse md:text-right" : ""}`}>
          <div
            className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "#E7F4EC" }}
          >
            <Icon d={step.icon} color={GREEN} className="w-4 h-4" />
          </div>
          <div className="flex-1">
                <h3 className="font-black text-[15px] leading-tight">{step.t}</h3>
                <p className="mt-0.5 font-medium text-sm leading-snug" style={{ color: MUTED }}>
                  {step.d}
                </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function BarnesNobleLander() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="min-h-screen bg-white antialiased overflow-x-hidden font-sans" style={{ color: INK }}>
      <style>{`
        .cta-btn { transition: transform .15s ease, box-shadow .2s ease; }
        .cta-btn:hover { transform: scale(1.04); box-shadow: 0 12px 32px rgba(0,0,0,0.22); }
        .cta-btn:active { transform: scale(0.98); }

        .orb { position: absolute; border-radius: 9999px; filter: blur(70px); opacity: .5; animation: orbDrift 12s ease-in-out infinite; }
        @keyframes orbDrift {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(30px, -30px) scale(1.15); }
        }

        .drifter { position: absolute; opacity: .72; animation: drift 9s ease-in-out infinite; }
        @keyframes drift {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-22px) rotate(8deg); }
        }

        .cat-card { transition: transform .3s cubic-bezier(.16,1,.3,1), box-shadow .3s ease; }
        .cat-card:hover { transform: translateY(-8px) scale(1.01); box-shadow: 0 24px 48px rgba(17,18,19,0.12); }
        .cat-card:hover .cat-icon { transform: translateY(-4px) rotate(4deg) scale(1.08); }
        .cat-icon { transition: transform .3s cubic-bezier(.34,1.56,.64,1); }

        .card-shine { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(115deg, transparent 35%, rgba(14,122,58,0.08) 47%, rgba(255,255,255,0.55) 52%, transparent 65%); background-size: 260% 100%; animation: cardShine 7s ease-in-out infinite; }
        @keyframes cardShine { 0%, 55% { background-position: 135% 0; } 85%, 100% { background-position: -60% 0; } }

        .icon-bob { animation: iconBob 4.5s ease-in-out infinite; }
        @keyframes iconBob { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-5px) rotate(-5deg); } }

        .cat-spark { position: absolute; top: 10px; right: 10px; color: #0E7A3A; animation: sparkTwinkle 3.4s ease-in-out infinite; }
        @keyframes sparkTwinkle { 0%, 100% { transform: scale(.75) rotate(0deg); opacity: .15; } 50% { transform: scale(1.2) rotate(25deg); opacity: .45; } }

        .faq-body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s cubic-bezier(.16,1,.3,1); }
        .faq-body.open { grid-template-rows: 1fr; }
        .faq-inner { overflow: hidden; }

        .pulse-dot { animation: pulseDot 1.8s ease-in-out infinite; }
        @keyframes pulseDot { 0%,100% { box-shadow: 0 0 0 0 rgba(74,222,128,.6); } 50% { box-shadow: 0 0 0 7px rgba(74,222,128,0); } }

        /* Timeline nodes are filled on load so no step can render "unlit" */
        .t-node { background-color: #FFFFFF; border: 2px solid #111213; color: #111213; box-shadow: none; }
        .t-card { transition: transform .25s cubic-bezier(.16,1,.3,1), border-color .25s ease, box-shadow .25s ease; }
        .t-card:hover { transform: translateY(-6px); border-color: rgba(14,122,58,.35); box-shadow: 0 18px 44px rgba(14,122,58,.12); }
        .t-line-progress { background: linear-gradient(180deg, #1A9A4A, #0E7A3A); }

        .spark { position: absolute; bottom: -12px; border-radius: 9999px; background: #0E7A3A; animation: sparkRise linear infinite; }
        @keyframes sparkRise {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          12% { opacity: .8; }
          100% { transform: translateY(-560px) scale(.3); opacity: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, .orb, .drifter, .card-shine, .icon-bob, .cat-spark, .spark, .pulse-dot { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* ── HERO ────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: "#FFFFFF" }}
      >
        <div className="relative mx-auto max-w-3xl px-6 pt-5 pb-1 md:pt-8 md:pb-2 text-center">
          <div style={{ color: INK }}>
            <span className="inline-flex max-w-full items-center gap-2.5">
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full"
                style={{ backgroundColor: GREEN, boxShadow: "0 0 12px 3px rgba(14,122,58,0.32)" }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 10h16v9a1 1 0 01-1 1H5a1 1 0 01-1-1z" />
                  <path d="M12 10v10" />
                  <path d="M4 14h16" />
                  <path d="M12 10c-2.2 0-3.5-1.1-3.5-2.5C8.5 6 10.2 5.6 12 7.2 13.8 5.6 15.5 6 15.5 7.5 15.5 8.9 14.2 10 12 10z" />
                </svg>
              </span>
              <span className="text-xs font-black tracking-[0.14em]" style={{ color: GREEN }}>
                EXCLUSIVE GIFT CARD
              </span>
            </span>
            <img
              src="/images/barnes-noble-gift-card.png"
              alt="Barnes & Noble $500 gift card with a green ribbon and bow"
              width={232}
              height={146}
              className="mx-auto mt-2 aspect-[86/54] w-[232px] max-w-[82%] rounded-lg object-cover object-center drop-shadow-md"
            />
            <h1 className="mt-2">
              <svg
                viewBox="0 0 360 62"
                role="img"
                aria-label="Follow the steps below to receive your $500 gift card"
                className="mx-auto block h-auto w-full max-w-[360px]"
              >
                <text
                  x="50%"
                  y="24"
                  textAnchor="middle"
                  fill={INK}
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 21, fontWeight: 900 }}
                >
                  Follow the steps below
                </text>
                <text
                  x="50%"
                  y="54"
                  textAnchor="middle"
                  fill={INK}
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 21, fontWeight: 900 }}
                >
                  to receive your $500 gift card
                </text>
              </svg>
            </h1>
            <p className="mt-2 text-[13.5px] font-medium text-slate-500 leading-[1.48] text-center max-w-[350px] mx-auto">
              Complete each step to qualify. Verification is required before your $500 gift card is issued.
            </p>
          </div>
        </div>
      </section>

      {/* ── FIVE STEPS — THE PATH TO YOUR GIFT CARD ─────── */}
      <section className="relative overflow-hidden bg-white">
        <div className="relative mx-auto max-w-5xl px-6 pt-1">
          {/* Timeline */}
          <div className="relative mt-2">
            {/* base line */}
            <div className="absolute left-[calc(1.125rem-1.5px)] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[3px] rounded-full bg-gray-200" />
            {/* progress line — full height on load */}
            <div className="t-line-progress absolute left-[calc(1.125rem-1.5px)] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[3px] rounded-full" />

            {STEPS.map((step, i) => (
              <TimelineRow key={step.t} step={step} index={i} />
            ))}
          </div>

          <div className="mt-3 flex flex-col items-center gap-3 text-center">
            <CTAButton dark large>
              Claim My Gift Card
            </CTAButton>
            <p className="max-w-sm text-pretty text-[10px] font-medium leading-snug" style={{ color: MUTED }}>
              Complete 4-5 deals fully to unlock your $500 gift card. Ensure every task is completed until the very end.
            </p>
            <div className="flex flex-col items-center gap-2">
              <div className="flex -space-x-2">
                {AVATARS.map((a) => (
                  <span
                    key={a.src}
                    className="block h-9 w-9 overflow-hidden rounded-full ring-2 ring-white"
                  >
                    <img
                      src={a.src}
                      alt={a.alt}
                      width={36}
                      height={36}
                      className="block h-full w-full object-cover text-transparent"
                      style={{ objectPosition: a.position }}
                    />
                  </span>
                ))}
              </div>
              <p className="max-w-[16rem] text-pretty text-[10px] font-medium leading-snug" style={{ color: MUTED }}>
                Join 12,000+ shoppers who&apos;ve already claimed their $500 gift card
              </p>
            </div>
          </div>
        </div>
        <section
          aria-label="Offer assurances"
          className="mt-2 border-y"
          style={{
            borderColor: "#C8E3D2",
            background: "linear-gradient(90deg, #ffffff 0%, #F3FAF6 18%, #F3FAF6 82%, #ffffff 100%)",
          }}
        >
          <ul className="mx-auto flex max-w-lg items-center justify-center gap-3 px-4 py-2.5 sm:gap-8">
            {[
              {
                label: "Verified",
                icon: "M12 3.2l6.2 2.2v5.4c0 4.2-2.6 7.2-6.2 8.8-3.6-1.6-6.2-4.6-6.2-8.8V5.4z M9.2 11.4l1.8 1.8 3.8-3.8",
              },
              {
                label: "Secure",
                icon: "M8 10.5V8.2a4 4 0 018 0v2.3 M7 10.5h10v8.2H7z",
              },
              {
                label: "Eligibility applies",
                icon: "M12 4.2l1.5 1.1 1.8-.2.7 1.7 1.6.9-.2 1.8 1.1 1.5-1.1 1.5.2 1.8-1.6.9-.7 1.7-1.8-.2L12 19.8l-1.5-1.1-1.8.2-.7-1.7-1.6-.9.2-1.8L5.5 12l1.1-1.5-.2-1.8 1.6-.9.7-1.7 1.8.2z M9.4 12.1l1.7 1.7 3.5-3.6",
              },
            ].map((item) => (
              <li key={item.label} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke={GREEN} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={item.icon} />
                </svg>
                <span className="text-xs font-semibold" style={{ color: GREEN }}>
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </section>

      {/* ── WHAT YOUR GIFT CARD COVERS ─────────��────────── */}
      <section style={{ backgroundColor: "#FFFFFF" }}>
        <div className="mx-auto max-w-6xl px-6 py-5 md:py-8 text-center">
          <div>
            <div className="text-sm font-black uppercase tracking-[1.5px]" style={{ color: GREEN }}>
              Holiday savings
            </div>
            <h2 className="mt-1.5">
              <svg
                viewBox="0 0 360 62"
                role="img"
                aria-label="What You Can Do With Your $500 Gift Card This Holiday Season"
                className="mx-auto block h-auto w-full max-w-[360px]"
              >
                <text
                  x="50%"
                  y="24"
                  textAnchor="middle"
                  fill={INK}
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 21, fontWeight: 900 }}
                >
                  What You Can Do With Your $500
                </text>
                <text
                  x="50%"
                  y="54"
                  textAnchor="middle"
                  fill={INK}
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 21, fontWeight: 900 }}
                >
                  Gift Card This Holiday Season
                </text>
              </svg>
            </h2>
          </div>

          <div className="mt-3 grid sm:grid-cols-2 gap-2 text-left">
            {CATEGORIES.map((c, i) => (
              <div
                key={c.t}
                className="cat-card relative overflow-hidden rounded-xl bg-white border border-gray-100 shadow-sm p-3 flex items-start gap-2.5"
              >
                {/* rolling light sweep */}
                <div className="card-shine" style={{ animationDelay: `${i * 1.8}s` }} aria-hidden="true" />
                {/* twinkling corner sparkle */}
                <span className="cat-spark" style={{ animationDelay: `${i * 0.8}s` }} aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                    <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z" />
                  </svg>
                </span>
                <div
                  className="cat-icon w-9 h-9 shrink-0 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "#E7F4EC" }}
                >
                  <div className="icon-bob" style={{ animationDelay: `${i * 0.6}s` }}>
                    <Icon d={c.icon} className="w-4 h-4" />
                  </div>
                </div>
                <div className="relative pr-4">
                  <h3 className="font-black text-[15px] leading-tight">{c.t}</h3>
                  <p className="mt-0.5 font-medium text-sm leading-snug" style={{ color: MUTED }}>
                    {c.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-5 md:py-8 text-center">
          <div>
            <div className="text-sm font-black uppercase tracking-[1.5px]" style={{ color: GREEN }}>
              Questions &amp; answers
            </div>
            <h2 className="mt-1.5">
              <svg
                viewBox="0 0 360 62"
                role="img"
                aria-label="Frequently Asked Questions"
                className="mx-auto block h-auto w-full max-w-[360px]"
              >
                <text
                  x="50%"
                  y="24"
                  textAnchor="middle"
                  fill={INK}
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 21, fontWeight: 900 }}
                >
                  Frequently Asked
                </text>
                <text
                  x="50%"
                  y="54"
                  textAnchor="middle"
                  fill={INK}
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 21, fontWeight: 900 }}
                >
                  Questions
                </text>
              </svg>
            </h2>
          </div>

          <div className="mt-3 flex flex-col gap-2 text-left">
            {FAQS.map((f, i) => (
              <div key={f.q} className="rounded-xl bg-white border border-gray-200 shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full flex items-center justify-between gap-3 px-3 py-3 text-left"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-black text-[15px] leading-tight" style={{ color: INK }}>
                    {f.q}
                  </span>
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200"
                    style={{ backgroundColor: "#FFFFFF", border: "1px solid #111213" }}
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className={`w-4 h-4 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`}
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 8l5 5 5-5"
                        stroke={INK}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
                <div className={`faq-body ${openFaq === i ? "open" : ""}`}>
                  <div className="faq-inner">
                    <p className="px-3 pb-3 font-medium text-sm leading-snug" style={{ color: MUTED }}>
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINALE — APPLY ──────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 pt-1 pb-5 text-center md:pb-6">
          <CTAButton large>Claim My Gift Card</CTAButton>
        </div>
      </section>
    </div>
  )
}
