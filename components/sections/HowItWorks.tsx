"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { themeFor } from "@/components/ui/productTheme";
import type { Product } from "@/lib/constants";

/*
 * Desktop geometry. These four numbers drive the winding path, so the ribbon,
 * the U-turn and the icon tiles stay aligned without any measurement at runtime.
 *
 *   LABEL_H + LINE_H + TILE_H          = one row
 *   ribbon centre                      = LABEL_H + LINE_H + TILE_H / 2   (row 1)
 *   vertical drop between the ribbons  = TILE_H / 2 + ROW_GAP + TILE_H / 2
 *   U-turn is a semicircle, so its centreline radius is half that drop.
 */
const LABEL_H = 132;
const LINE_H = 28;
const TILE_H = 96;
const ROW_GAP = 120;

const RIBBON = 28; // ribbon / U-turn thickness
const DROP = TILE_H / 2 + ROW_GAP + TILE_H / 2; // 216
const TURN_W = RIBBON / 2 + DROP / 2; // 122
const TURN_H = DROP + RIBBON; // 244
const TURN_TOP = LABEL_H + LINE_H + TILE_H / 2 - RIBBON / 2; // 194

const icons: Record<string, string> = {
  door: "M3 21h18M6 21V5a2 2 0 012-2h8a2 2 0 012 2v16M14 12h.01",
  qr: "M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h2m2 0h2m-6 4h2m2 0h2",
  shield:
    "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  form: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  bell: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
  exit: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1",
  laptop:
    "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  login: "M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1",
  activity: "M13 10V3L4 14h7v7l9-11h-7z",
  task: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
  clock: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  chart:
    "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  menu: "M4 6h16M4 10h16M4 14h16M4 18h10",
  printer:
    "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z",
  chef: "M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.657 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z",
  payment: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
};

type Step = Product["howItWorks"][number];

function StepIcon({ name, className }: { name: string; className: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d={icons[name] ?? icons.form} />
    </svg>
  );
}

/** Icon tile that sits on the ribbon. */
function Tile({ step, index, iconClass }: { step: Step; index: number; iconClass: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      className="relative w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg flex items-center justify-center"
    >
      <StepIcon name={step.icon} className={`w-7 h-7 ${iconClass}`} />
      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[11px] font-bold flex items-center justify-center">
        {index + 1}
      </span>
    </motion.div>
  );
}

function Label({ step, index, align }: { step: Step; index: number; align: "end" | "start" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: align === "end" ? 12 : -12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="text-center px-2"
    >
      <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5">{step.title}</h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{step.description}</p>
    </motion.div>
  );
}

const DashedLine = () => (
  <div
    className="w-0 mx-auto border-l-2 border-dashed border-gray-300 dark:border-gray-600"
    style={{ height: LINE_H }}
  />
);

export default function HowItWorks({ product }: { product: Product }) {
  const theme = themeFor(product.color);
  const steps = product.howItWorks;
  const top = steps.slice(0, 3);
  const bottom = steps.slice(3);

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <Container>
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-300 mb-5">
            {product.howItWorksNote}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            How {product.name} works
          </h2>
        </div>

        {/* ── Desktop: winding journey path ── */}
        <div className="hidden lg:block relative" style={{ paddingRight: TURN_W }}>
          {/* Row 1 — left to right */}
          <div>
            <div className="grid grid-cols-3 gap-8 items-end" style={{ height: LABEL_H }}>
              {top.map((step, i) => (
                <Label key={step.title} step={step} index={i} align="end" />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-8">
              {top.map((step) => (
                <DashedLine key={step.title} />
              ))}
            </div>
            <div className="relative" style={{ height: TILE_H }}>
              <div
                className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 rounded-l-full ${theme.ribbonTop}`}
                style={{ height: RIBBON }}
              />
              <div className="relative z-10 grid grid-cols-3 gap-8 h-full items-center justify-items-center">
                {top.map((step, i) => (
                  <Tile key={step.title} step={step} index={i} iconClass={theme.icon} />
                ))}
              </div>
            </div>
          </div>

          <div style={{ height: ROW_GAP }} />

          {/* Row 2 — right to left, so the steps are reversed on screen */}
          <div>
            <div className="relative" style={{ height: TILE_H }}>
              <div
                className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 rounded-l-full ${theme.ribbonBottom}`}
                style={{ height: RIBBON }}
              />
              <div className="relative z-10 grid grid-cols-3 gap-8 h-full items-center justify-items-center">
                {[...bottom].reverse().map((step) => (
                  <Tile
                    key={step.title}
                    step={step}
                    index={steps.indexOf(step)}
                    iconClass={theme.icon}
                  />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-8">
              {bottom.map((step) => (
                <DashedLine key={step.title} />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-8 items-start" style={{ height: LABEL_H }}>
              {[...bottom].reverse().map((step) => (
                <Label key={step.title} step={step} index={steps.indexOf(step)} align="start" />
              ))}
            </div>
          </div>

          {/* U-turn joining the two ribbons on the right */}
          <div
            aria-hidden="true"
            className={`absolute right-0 rounded-r-full border-l-0 ${theme.ribbonTurn}`}
            style={{
              top: TURN_TOP,
              width: TURN_W,
              height: TURN_H,
              borderTopWidth: RIBBON,
              borderRightWidth: RIBBON,
              borderBottomWidth: RIBBON,
            }}
          />
        </div>

        {/* ── Mobile / tablet: vertical timeline ── */}
        <div className="lg:hidden relative max-w-xl mx-auto">
          <div
            aria-hidden="true"
            className={`absolute left-8 top-4 bottom-4 w-1 rounded-full ${theme.ribbonRail}`}
          />
          <ol className="space-y-6">
            {steps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: (i % 3) * 0.06 }}
                className="relative flex items-start gap-5 pl-0"
              >
                <div className="relative z-10 w-16 h-16 flex-shrink-0 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg flex items-center justify-center">
                  <StepIcon name={step.icon} className={`w-7 h-7 ${theme.icon}`} />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[11px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <div className="pt-1">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
