import { MetadataRoute } from "next";
import { siteConfig, products } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/saas-solutions",
    ...products.map((product) => `/saas-solutions/${product.slug}`),
    "/contact",
    "/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
