"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { services } from "@/lib/constants";

/* ── Pastel palette per card (soft card bg, inner panel, badge) ── */
interface Tone {
  card: string;
  panel: string;
  badge: string;
  accent: string;
  accentSoft: string;
}

const tones: Tone[] = [
  {
    card: "bg-[#FCF1F1] dark:bg-rose-500/[0.06]",
    panel: "bg-white/60 dark:bg-white/[0.03]",
    badge: "bg-[#FCE1E1] text-[#DC2626] dark:bg-rose-500/20 dark:text-rose-400",
    accent: "bg-[#F9D3D3] dark:bg-rose-500/30",
    accentSoft: "bg-[#FBE4E4] dark:bg-rose-500/20",
  },
  {
    card: "bg-[#FEF5EB] dark:bg-orange-500/[0.06]",
    panel: "bg-white/60 dark:bg-white/[0.03]",
    badge: "bg-[#FDE6CC] text-[#D97706] dark:bg-orange-500/20 dark:text-orange-400",
    accent: "bg-[#F1AE62] dark:bg-orange-400/70",
    accentSoft: "bg-[#FBE2C4] dark:bg-orange-500/20",
  },
  {
    card: "bg-[#EEF4FD] dark:bg-blue-500/[0.06]",
    panel: "bg-white/60 dark:bg-white/[0.03]",
    badge: "bg-[#DCE7FC] text-[#3B6FE0] dark:bg-blue-500/20 dark:text-blue-400",
    accent: "bg-[#5E9BF7] dark:bg-blue-400/80",
    accentSoft: "bg-[#D8E5FB] dark:bg-blue-500/20",
  },
  {
    card: "bg-[#EDFAF2] dark:bg-emerald-500/[0.06]",
    panel: "bg-white/60 dark:bg-white/[0.03]",
    badge: "bg-[#D6F5E3] text-[#16A34A] dark:bg-emerald-500/20 dark:text-emerald-400",
    accent: "bg-[#4ADE80] dark:bg-emerald-400/80",
    accentSoft: "bg-[#D3F3E0] dark:bg-emerald-500/20",
  },
  {
    card: "bg-[#F4F0FD] dark:bg-violet-500/[0.06]",
    panel: "bg-white/60 dark:bg-white/[0.03]",
    badge: "bg-[#E6DDFB] text-[#7C3AED] dark:bg-violet-500/20 dark:text-violet-400",
    accent: "bg-[#A78BFA] dark:bg-violet-400/80",
    accentSoft: "bg-[#E9E1FC] dark:bg-violet-500/20",
  },
  {
    card: "bg-[#FDF8E8] dark:bg-amber-500/[0.06]",
    panel: "bg-white/60 dark:bg-white/[0.03]",
    badge: "bg-[#FBEFC4] text-[#B45309] dark:bg-amber-500/20 dark:text-amber-400",
    accent: "bg-[#F5C84C] dark:bg-amber-400/80",
    accentSoft: "bg-[#F9EDC2] dark:bg-amber-500/20",
  },
];

/* ── Thin line icons (top-left of each card) ── */
const iconMap: Record<string, React.ReactNode> = {
  globe: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
  ),
  smartphone: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
  ),
  brain: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
  ),
  cloud: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
  ),
  lightbulb: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  ),
  palette: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
  ),
};

/* ── Small glyphs for the round badge on each illustration ── */
const badgeGlyph: Record<string, React.ReactNode> = {
  globe: <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />,
  smartphone: <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />,
  brain: <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />,
  cloud: <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />,
  lightbulb: <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />,
  palette: <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />,
};

const bar = "h-2 rounded-full";
const grey = "bg-gray-200 dark:bg-gray-700";

/* ── Mini UI sketch inside each card, one per service ── */
function Sketch({ icon, tone }: { icon: string; tone: Tone }) {
  switch (icon) {
    case "globe":
      return (
        <>
          <div className="flex gap-1 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600" />
            <span className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600" />
            <span className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600" />
            <span className={`ml-2 w-20 ${bar} ${tone.accentSoft}`} />
          </div>
          <div className={`w-3/4 ${bar} h-2.5 bg-gray-900 dark:bg-gray-200 mb-2`} />
          <div className={`w-3/5 ${bar} ${grey} mb-2`} />
          <div className={`w-2/5 ${bar} ${grey}`} />
        </>
      );
    case "smartphone":
      return (
        <div className="flex items-end gap-3">
          <div className="w-14 h-20 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-1.5 flex flex-col gap-1">
            <div className={`h-6 rounded-md ${tone.accentSoft}`} />
            <div className={`${bar} h-1.5 ${grey}`} />
            <div className={`${bar} h-1.5 w-2/3 ${grey}`} />
          </div>
          <div className="flex-1 space-y-2 pb-1">
            <div className={`w-4/5 ${bar} h-2.5 bg-gray-900 dark:bg-gray-200`} />
            <div className={`w-3/5 ${bar} ${grey}`} />
            <div className={`w-2/5 ${bar} ${tone.accent}`} />
          </div>
        </div>
      );
    case "brain":
      return (
        <>
          <div className={`w-2/5 h-6 rounded-full ${grey} mb-3 flex items-center px-3`}>
            <span className="w-full h-1.5 rounded-full bg-gray-300 dark:bg-gray-600" />
          </div>
          <div className={`ml-auto mr-6 w-3/5 h-7 rounded-full ${tone.accent} flex items-center px-3 mb-3`}>
            <span className="w-full h-1.5 rounded-full bg-white/90" />
          </div>
          <div className="flex gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${tone.accent}`} />
            <span className={`w-1.5 h-1.5 rounded-full ${tone.accent} opacity-70`} />
            <span className={`w-1.5 h-1.5 rounded-full ${tone.accent} opacity-40`} />
          </div>
        </>
      );
    case "cloud":
      return (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 px-2.5 py-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${i === 2 ? "bg-gray-300 dark:bg-gray-600" : tone.accent}`} />
              <span className={`flex-1 ${bar} h-1.5 ${grey}`} />
              <span className={`w-6 ${bar} h-1.5 ${tone.accentSoft}`} />
            </div>
          ))}
        </div>
      );
    case "lightbulb":
      return (
        <>
          <div className={`mx-auto w-2/5 ${bar} h-2.5 bg-gray-900 dark:bg-gray-200 mb-3`} />
          <div className="flex items-end gap-2 h-12 px-2">
            {[40, 65, 50, 85, 70].map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-md ${i === 3 ? tone.accent : tone.accentSoft}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-1 h-px bg-gray-200 dark:bg-gray-700" />
        </>
      );
    default:
      return (
        <>
          <div className="flex gap-2 mb-3">
            {["bg-[#F9D3D3]", "bg-[#FBE2C4]", "bg-[#D8E5FB]", "bg-[#D3F3E0]", tone.accent].map((c, i) => (
              <span key={i} className={`w-6 h-6 rounded-lg ${c}`} />
            ))}
          </div>
          <div className={`w-3/4 ${bar} h-2.5 bg-gray-900 dark:bg-gray-200 mb-2`} />
          <div className={`w-1/2 ${bar} ${grey}`} />
        </>
      );
  }
}

export default function ServicesGrid() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28 pb-8 lg:pb-12 bg-white dark:bg-gray-950">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block text-[#8A5A12] dark:text-amber-400 font-semibold text-sm tracking-[0.12em] uppercase mb-4">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-gray-900 dark:text-white leading-tight tracking-tight">
            Services that make a difference
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {services.map((service, index) => {
            const tone = tones[index % tones.length];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.1 }}
                className={`group flex flex-col rounded-[28px] p-7 lg:p-8 ${tone.card}`}
              >
                <svg
                  className="w-9 h-9 text-gray-900 dark:text-white mb-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  {iconMap[service.icon]}
                </svg>

                <h3 className="text-[1.35rem] font-bold text-gray-900 dark:text-white mb-3 leading-snug">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-[15px] leading-7 tracking-wide mb-5">
                  {service.description}
                </p>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 mb-8 w-fit"
                >
                  Explore {service.title}
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                  </svg>
                </Link>

                {/* Illustration panel */}
                <div className={`mt-auto rounded-2xl px-6 pt-7 pb-6 sm:px-10 ${tone.panel}`}>
                  <div className="relative max-w-[260px] mx-auto transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 pr-8 min-h-[118px]">
                      <Sketch icon={service.icon} tone={tone} />
                    </div>
                    <div
                      className={`absolute -right-4 bottom-3 w-11 h-11 rounded-full ring-4 ring-white dark:ring-gray-900 flex items-center justify-center ${tone.badge}`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        {badgeGlyph[service.icon]}
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
