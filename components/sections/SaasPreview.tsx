"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { products } from "@/lib/constants";
import { themeFor } from "@/components/ui/productTheme";
import { productMockups } from "@/components/sections/ProductMockups";

export default function SaasPreview() {
  return (
    <section className="section-padding bg-white dark:bg-gray-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-primary-500/5 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px]" />

      <Container>
        <SectionHeading
          label="Our Products"
          title="SaaS Solutions Built to Scale"
          description="Production-ready platforms designed for modern businesses. Multi-tenant, secure, and cloud-native."
        />

        <div className="space-y-12">
          {products.map((product, index) => {
            const theme = themeFor(product.color);
            return (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-4 sm:p-6 md:p-8 lg:p-10 relative overflow-hidden"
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
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className={index % 2 === 1 ? "lg:order-1" : ""}
                >
                  {productMockups[product.name]}
                </motion.div>
              </div>
            </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
