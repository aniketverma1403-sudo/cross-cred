import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
}

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-brand-border bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-wider text-brand-slate">
          {title}
        </p>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-teal-light text-brand-teal">
          <Icon size={18} />
        </div>
      </div>

      <p className="mt-3 text-2xl font-bold text-brand-navy">
        {value}
      </p>

      <p className="mt-1 text-xs text-brand-slate">
        {description}
      </p>
    </div>
  );
}