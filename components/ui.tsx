// Small shadcn/ui-style components (copy-in source, cva + tailwind-merge).
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...i: ClassValue[]) => twMerge(clsx(i));
const button = cva("inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-indigo-500 disabled:opacity-50", {
  variants: { variant: {
    default: "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow hover:opacity-90",
    outline: "border border-slate-300 bg-white/60 hover:bg-slate-100 dark:border-slate-700 dark:bg-transparent dark:hover:bg-slate-800",
    success: "bg-emerald-600 text-white hover:bg-emerald-700",
    danger: "bg-rose-600 text-white hover:bg-rose-700",
  } },
  defaultVariants: { variant: "default" },
});
export const Button = ({ className, variant, ...p }: React.ComponentProps<"button"> & VariantProps<typeof button>) => <button className={cn(button({ variant }), className)} {...p} />;
export const Input = (p: React.ComponentProps<"input">) => <input {...p} className={cn("w-full rounded-xl border border-slate-300 bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/40 dark:border-slate-700 dark:bg-slate-900/60", p.className)} />;
export const Card = (p: React.ComponentProps<"div">) => <div {...p} className={cn("rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60", p.className)} />;
export const Badge = ({ tone = "slate", ...p }: React.ComponentProps<"span"> & { tone?: "slate" | "green" | "red" }) => (
  <span {...p} className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", { slate: "bg-slate-200 dark:bg-slate-700", green: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200", red: "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200" }[tone], p.className)} />
);
