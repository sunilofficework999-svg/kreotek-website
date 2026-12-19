"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";
import HowItWorks from "@/components/sections/HowItWorks";
import { themeFor } from "@/components/ui/productTheme";
import { productMockups } from "@/components/sections/ProductMockups";
import { products, type Product } from "@/lib/constants";

const CheckIcon = ({ className }: { className: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export default function ProductDetailContent({ product }: { product: Product }) {
  const theme = themeFor(product.color);
  const otherProducts = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      {/* ── Hero ── */}
      <section className="section-padding pt-24 sm:pt-32 bg-white dark:bg-gray-950 relative overflow-hidden">
        <div
          className={`absolute -top-20 right-0 w-[500px] h-[400px] rounded-full blur-[120px] opacity-15 ${theme.glow}`}
        />

        <Container>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="relative z-10 mb-8">
            <ol className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <li>
                <Link href="/" className="hover:text-primary-600 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/saas-solutions" className="hover:text-primary-600 transition-colors">
                  SaaS Solutions
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-gray-900 dark:text-white font-medium">{product.name}</li>
            </ol>
          </nav>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className={`px-3 py-1 text-xs font-bold rounded-full ${theme.badge}`}>
                  {product.name}
                </span>
                <span className="text-gray-500 dark:text-gray-400 text-sm">SaaS Platform</span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                {product.fullName}
              </h1>
              <p className={`text-lg font-medium mb-5 ${theme.tagline}`}>{product.tagline}</p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="flex flex-wrap gap-3">
                <Button href="/contact" variant="primary">
                  Request Demo
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Button>
                <Button href="/saas-solutions" variant="secondary">
                  All Products
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              {productMockups[product.name]}
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ── Overview ── */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-widest uppercase mb-4">
              Overview
            </span>
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
              {product.overview}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* ── How it works ── */}
      <HowItWorks product={product} />

      {/* ── Features ── */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <Container>
          <SectionHeading
            label="Capabilities"
            title="What's Included"
            description={`Everything ${product.name} ships with, out of the box.`}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {product.features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}
                className="glass-card p-5 flex items-start gap-3"
              >
                <CheckIcon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${theme.icon}`} />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Benefits ── */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <Container>
          <SectionHeading
            label="Why It Works"
            title={`What ${product.name} Changes`}
            description="The practical difference once it is running."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: (index % 2) * 0.1 }}
                className="glass-card p-7"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${theme.badge}`}
                >
                  <span className="text-sm font-black">{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Use cases ── */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block text-primary-600 font-semibold text-sm tracking-widest uppercase mb-4">
                Who It&apos;s For
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Built for teams that run on {product.name.replace("Desk", "")}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                {product.name} is in use across setups of very different sizes. These are the ones it
                fits most naturally.
              </p>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3"
            >
              {product.useCases.map((useCase) => (
                <li
                  key={useCase}
                  className="glass-card p-4 flex items-center gap-3 text-gray-700 dark:text-gray-300"
                >
                  <CheckIcon className={`w-5 h-5 flex-shrink-0 ${theme.icon}`} />
                  <span className="text-sm">{useCase}</span>
                </li>
              ))}
            </motion.ul>
          </div>
        </Container>
      </section>

      {/* ── FAQs ── */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <Container>
          <SectionHeading
            label="FAQ"
            title="Common Questions"
            description={`The things teams usually ask before rolling out ${product.name}.`}
          />

          <div className="max-w-3xl mx-auto space-y-3">
            {product.faqs.map((faq, index) => (
              <motion.details
                key={faq.q}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="glass-card p-5 group"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-gray-900 dark:text-white">
                  {faq.q}
                  <svg
                    className="w-5 h-5 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  {faq.a}
                </p>
              </motion.details>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Other products ── */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <Container>
          <SectionHeading
            label="More From Kreotek"
            title="Our Other Platforms"
            description="Built on the same stack, run from the same account."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {otherProducts.map((other) => {
              const otherTheme = themeFor(other.color);
              return (
                <motion.div
                  key={other.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2, delay: 0 } }}
                >
                  <Link
                    href={`/saas-solutions/${other.slug}`}
                    className="glass-card p-7 block h-full"
                  >
                    <span
                      className={`inline-block px-3 py-1 text-xs font-bold rounded-full mb-4 ${otherTheme.badge}`}
                    >
                      {other.name}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {other.tagline}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
                      {other.description}
                    </p>
                    <span className={`text-sm font-semibold inline-flex items-center gap-2 ${otherTheme.tagline}`}>
                      Explore {other.name}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
