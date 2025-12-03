"use client";
import { cn } from "@/lib/utils";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export function Select({ className, children, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        "h-10 w-full rounded-lg border border-neutral-300/80 bg-white/90 px-3 text-sm shadow-sm",
        "focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black transition-shadow",
        "dark:bg-neutral-900 dark:border-neutral-700",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
