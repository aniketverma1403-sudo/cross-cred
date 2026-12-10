
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe2, LogOut, X } from "lucide-react";

import { dashboardNav, accountNav } from "./dashboard-nav";
import { cn } from "@/lib/utils";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function DashboardSidebar({
  open,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  function renderLinks(items: typeof dashboardNav) {
    return items.map((item) => {
      const Icon = item.icon;

      const active =
        item.href === "/dashboard"
          ? pathname === item.href
          : pathname === item.href ||
            pathname.startsWith(`${item.href}/`);

      return (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
            active
              ? "bg-brand-teal-light text-brand-teal"
              : "text-brand-slate hover:bg-brand-background hover:text-brand-navy"
          )}
        >
          <Icon size={19} />
          {item.title}
        </Link>
      );
    });
  }

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-brand-border bg-white transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-brand-border px-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal text-white">
              <Globe2 size={23} />
            </div>

            <span className="text-xl font-bold tracking-tight text-brand-navy">
              Cross<span className="text-brand-teal">Cred</span>
            </span>
          </Link>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-brand-slate hover:bg-brand-background lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-brand-slate">
            Workspace
          </p>

          <nav className="space-y-1">
            {renderLinks(dashboardNav)}
          </nav>

          <p className="mb-3 mt-9 px-3 text-xs font-semibold uppercase tracking-wider text-brand-slate">
            Account
          </p>

          <nav className="space-y-1">
            {renderLinks(accountNav)}
          </nav>
        </div>

        {/* Security card */}
        <div className="m-4 rounded-xl bg-brand-background p-4">
          <p className="text-sm font-semibold text-brand-navy">
            Your data matters
          </p>

          <p className="mt-2 text-xs leading-5 text-brand-slate">
            CrossCred is designed around secure and consent-based financial workflows.
          </p>
        </div>

        {/* Bottom */}
        <div className="border-t border-brand-border p-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-brand-slate hover:bg-brand-background"
          >
            <LogOut size={18} />
            Back to website
          </Link>
        </div>
      </aside>
    </>
  );
}
