import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, siteConfig } from "@/lib/constants";
import ProductDetailContent from "./ProductDetailContent";

// Required for output: "export" — pre-renders one page per product.
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.fullName,
    description: product.description,
    alternates: {
      canonical: `${siteConfig.url}/saas-solutions/${product.slug}`,
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailContent product={product} />;
}
