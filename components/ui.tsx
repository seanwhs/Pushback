// Small shadcn/ui-style components (copy-in source, cva + tailwind-merge).
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...i: ClassValue[]) => twMerge(clsx(i));
const button = cva("inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium focus-visible:outline-2 disabled:opacity-50", {
  variants: { variant: { default: "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900", outline: "border border-neutral-300 dark:border-neutral-700" } },
  defaultVariants: { variant: "default" },
});
export const Button = ({ className, variant, ...p }: React.ComponentProps<"button"> & VariantProps<typeof button>) => <button className={cn(button({ variant }), className)} {...p} />;
export const Input = (p: React.ComponentProps<"input">) => <input {...p} className={cn("w-full rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700", p.className)} />;
export const Card = (p: React.ComponentProps<"div">) => <div {...p} className={cn("rounded-xl border border-neutral-200 p-4 dark:border-neutral-800", p.className)} />;
