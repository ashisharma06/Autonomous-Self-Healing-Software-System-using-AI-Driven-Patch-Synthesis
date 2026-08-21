import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "brand";
}

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  variant = "default",
}: StatCardProps) {
  const variantStyles = {
    default: "border-slate-200 bg-white text-slate-900",
    brand: "border-indigo-100 bg-white text-indigo-950",
    success: "border-emerald-100 bg-white text-emerald-950",
    warning: "border-amber-100 bg-white text-amber-950",
    danger: "border-rose-100 bg-white text-rose-950",
  };

  const iconBgStyles = {
    default: "bg-slate-100 text-slate-600",
    brand: "bg-indigo-50 text-indigo-600",
    success: "bg-emerald-50 text-emerald-600",
    warning: "bg-amber-50 text-amber-600",
    danger: "bg-rose-50 text-rose-600",
  };

  return (
    <div
      className={cn(
        "p-5 rounded-lg border shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all",
        variantStyles[variant]
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{title}</span>
        {icon && (
          <div
            className={cn(
              "w-8 h-8 rounded-md flex items-center justify-center",
              iconBgStyles[variant]
            )}
          >
            {icon}
          </div>
        )}
      </div>
      <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
        {value}
      </div>
      {subtitle && (
        <p className="mt-1 text-xs text-slate-500 font-normal">{subtitle}</p>
      )}
    </div>
  );
}
