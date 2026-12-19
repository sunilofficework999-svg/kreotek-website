// Per-product accent styling. Lives under components/ so Tailwind's content
// scanner picks up these class strings (lib/ is not in the content globs).

export type ProductColor = "blue" | "emerald" | "violet";

export interface ProductTheme {
  glow: string;
  badge: string;
  icon: string;
  tagline: string;
  buttonVariant: "primary" | "outline";
  /** Journey-path ribbon on the "How it works" section. */
  ribbonTop: string;
  ribbonBottom: string;
  ribbonTurn: string;
  ribbonRail: string;
  /** Active-tab underline on the home "Our Products" section. */
  dot: string;
  /** Lightest tint for the product card background. */
  cardBg: string;
}

export const productThemes: Record<ProductColor, ProductTheme> = {
  blue: {
    glow: "bg-primary-500",
    badge: "bg-primary-50 text-primary-600 border border-primary-100",
    icon: "text-primary-600",
    tagline: "text-primary-600",
    buttonVariant: "primary",
    ribbonTop: "bg-gradient-to-r from-primary-400 to-primary-500",
    ribbonBottom: "bg-gradient-to-l from-primary-500 to-primary-600",
    ribbonTurn: "border-primary-500",
    ribbonRail: "bg-gradient-to-b from-primary-400 to-primary-600",
    dot: "bg-primary-500",
    cardBg: "bg-[#FFF6F5] dark:bg-primary-500/[0.06]",
  },
  emerald: {
    glow: "bg-emerald-500",
    badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    icon: "text-emerald-400",
    tagline: "text-emerald-400",
    buttonVariant: "outline",
    ribbonTop: "bg-gradient-to-r from-emerald-400 to-emerald-500",
    ribbonBottom: "bg-gradient-to-l from-emerald-500 to-emerald-600",
    ribbonTurn: "border-emerald-500",
    ribbonRail: "bg-gradient-to-b from-emerald-400 to-emerald-600",
    dot: "bg-emerald-500",
    cardBg: "bg-[#F2FBF6] dark:bg-emerald-500/[0.06]",
  },
  violet: {
    glow: "bg-violet-500",
    badge: "bg-violet-50 text-violet-600 border border-violet-200 dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/20",
    icon: "text-violet-600 dark:text-violet-400",
    tagline: "text-violet-600 dark:text-violet-400",
    buttonVariant: "outline",
    ribbonTop: "bg-gradient-to-r from-violet-400 to-violet-500",
    ribbonBottom: "bg-gradient-to-l from-violet-500 to-violet-600",
    ribbonTurn: "border-violet-500",
    ribbonRail: "bg-gradient-to-b from-violet-400 to-violet-600",
    dot: "bg-violet-500",
    cardBg: "bg-[#F8F5FF] dark:bg-violet-500/[0.06]",
  },
};

export function themeFor(color: string): ProductTheme {
  return productThemes[color as ProductColor] ?? productThemes.blue;
}
