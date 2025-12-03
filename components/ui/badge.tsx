"use client";
import { cn } from "@/lib/utils";

export function Badge({ variant = "default", className, ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: "default" | "success" | "warning" | "destructive" }) {
  const base = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
  const styles = {
    default: "bg-neutral-200 text-neutral-700",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-800",
    destructive: "bg-rose-100 text-rose-700",
  };
  return <span className={cn(base, styles[variant], className)} {...props} />;
}
