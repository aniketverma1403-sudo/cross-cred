"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Menu, Search } from "lucide-react";

import { dashboardNav, accountNav } from "./dashboard-nav";

interface HeaderProps {
  onMenuClick: () => void;
}

export function DashboardHeader({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();

  const currentPage = [...dashboardNav, ...accountNav].find(
    (item) => item.href === pathname
  );

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-brand-border bg-white/95 px-4 backdrop-blur sm:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-brand-slate hover:bg-brand-background lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="font-semibold text-brand-navy">
            {currentPage?.title || "Dashboard"}
          </h2>

          <p className="hidden text-xs text-brand-slate sm:block">
            Welcome to your CrossCred workspace
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="hidden items-center gap-2 rounded-lg border border-brand-border px-3 py-2 md:flex">
          <Search size={17} className="text-brand-slate" />
          <input
            type="search"
            placeholder="Search..."
            aria-label="Search dashboard"
            className="w-32 bg-transparent text-sm outline-none placeholder:text-brand-slate"
          />
        </div>

        <Link
          href="/dashboard/notifications"
          aria-label="Notifications"
          className="relative rounded-lg border border-brand-border p-2.5 text-brand-slate hover:bg-brand-background"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-teal" />
        </Link>

        <div className="flex items-center gap-3 border-l border-brand-border pl-3 sm:pl-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-teal-light font-semibold text-brand-teal">
            AV
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-brand-navy">
              Aniket Verma
            </p>

            <p className="text-xs text-brand-slate">
              Applicant
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
