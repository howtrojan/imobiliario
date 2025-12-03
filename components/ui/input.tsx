"use client";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "flex h-10 w-full rounded-lg border border-neutral-300/80 bg-white/90 px-3 py-2 text-sm shadow-sm placeholder:text-neutral-400",
        "focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black transition-shadow",
        "dark:bg-neutral-900 dark:border-neutral-700",
        className
      )}
      {...props}
    />
  );
}
