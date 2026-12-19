"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { products } from "@/lib/constants";
import { themeFor } from "@/components/ui/productTheme";
import { productMockups } from "@/components/sections/ProductMockups";

type Product = (typeof products)[number];

const count = products.length;

/* Sticky offsets: navbar (64px) + tab bar (64px), then each stacked panel peeks 14px lower. */
const NAV_H = 64;
const TABS_H = 64;
const STACK_TOP = NAV_H + TABS_H + 16;
const PEEK = 14;

/* Panels only pin and stack on desktop; on smaller screens they are taller than the viewport. */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

/* ── A product card that pins and shrinks as the next one stacks over it ── */
function StackPanel({
  product,
  index,
  progress,
  stacked,
  panelRef,
}: {
  product: Product;
  index: number;
  progress: MotionValue<number>;
  stacked: boolean;
  panelRef: (el: HTMLDivElement | null) => void;
}) {
  const theme = themeFor(product.color);
  const shrink = useTransform(progress, [index / count, 1], [1, 1 - (count - 1 - index) * 0.035]);

  return (
    <motion.div
      ref={panelRef}
      style={
        stacked
          ? { position: "sticky", top: STACK_TOP + index * PEEK, scale: shrink, transformOrigin: "top center" }
          : undefined
      }
      className={`glass-card ${theme.cardBg} p-4 sm:p-6 md:p-8 lg:p-10 relative overflow-hidden shadow-[0_-8px_30px_-12px_rgba(15,23,42,0.12)] ${
        index < count - 1 ? "mb-8 lg:mb-[20vh]" : ""
      }`}
    >
      {/* Accent Glow */}
      <div
        className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-20 ${theme.glow}`}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Content */}
        <div className={index % 2 === 1 ? "lg:order-2" : ""}>
          {/* Product Badge */}
          <div className="flex items-center gap-3 mb-6">
            <span
              className={`px-3 py-1 text-xs font-bold rounded-full ${theme.badge}`}
            >
              {product.name}
            </span>
            <span className="text-gray-500 dark:text-gray-400 text-sm">SaaS Platform</span>
          </div>

          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {product.fullName}
          </h3>
          <p className="text-gray-500 text-sm mb-2 font-medium">
            {product.tagline}
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {product.features.slice(0, 6).map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
              >
                <svg
                  className={`w-4 h-4 flex-shrink-0 ${theme.icon}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {feature}
              </div>
            ))}
          </div>

          <Button
            href={`/saas-solutions/${product.slug}`}
            variant={theme.buttonVariant}
            size="sm"
          >
            Learn More
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </Button>
        </div>

        {/* Phone Mockups */}
        <div className={index % 2 === 1 ? "lg:order-1" : ""}>
          {productMockups[product.name]}
        </div>
      </div>
    </motion.div>
  );
}

export default function SaasPreview() {
  const stackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  // Active tab = the last panel that has reached its pinned position.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let next = 0;
      panelRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= STACK_TOP + i * PEEK + 2) next = i;
      });
      setActive(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Markers sit in normal flow, so they give each panel's un-pinned position.
  const goTo = (index: number) => {
    const marker = markerRefs.current[index];
    if (!marker) return;
    const top = marker.getBoundingClientRect().top + window.scrollY - (STACK_TOP + index * PEEK);
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section className="bg-white dark:bg-gray-950 relative pt-8 lg:pt-12 pb-12 lg:pb-16">
      <Container className="px-4 sm:px-6 lg:px-8 [&>div]:!mb-4 lg:[&>div]:!mb-6">
        <SectionHeading
          label="Our Products"
          title="SaaS Solutions Built to Scale"
          description="Production-ready platforms designed for modern businesses. Multi-tenant, secure, and cloud-native."
        />
      </Container>

      {/* Sticky tab bar */}
      <div
        className="sticky z-30 bg-white/95 dark:bg-gray-950/95 backdrop-blur"
        style={{ top: NAV_H, height: TABS_H }}
      >
        <Container className="h-full px-4 sm:px-6 lg:px-8 flex items-center">
          <nav className="flex h-full gap-6 sm:gap-9 overflow-x-auto">
            {products.map((product, index) => {
              const theme = themeFor(product.color);
              const isActive = index === active;
              return (
                <button
                  key={product.name}
                  type="button"
                  onClick={() => goTo(index)}
                  className={`relative shrink-0 h-full text-[15px] sm:text-base font-semibold transition-colors ${
                    isActive
                      ? "text-gray-900 dark:text-white"
                      : "text-slate-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  }`}
                >
                  {product.name}
                  {isActive && (
                    <motion.span
                      layoutId="product-tab-underline"
                      className={`absolute left-0 right-0 bottom-2.5 h-[3px] rounded-full ${theme.dot}`}
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </Container>
      </div>

      {/* Stacking product cards */}
      <Container className="px-4 sm:px-6 lg:px-8 mt-2">
        <div ref={stackRef} className="relative">
          {products.map((product, index) => (
            <div key={product.name} className="contents">
              <div ref={(el) => { markerRefs.current[index] = el; }} aria-hidden />
              <StackPanel
                product={product}
                index={index}
                progress={scrollYProgress}
                stacked={isDesktop}
                panelRef={(el) => { panelRefs.current[index] = el; }}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
