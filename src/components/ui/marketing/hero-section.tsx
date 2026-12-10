import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Globe2,
  TrendingUp,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function DashboardPreview() {
  return (
    <div className="relative rounded-2xl border border-brand-border bg-white p-4 shadow-2xl shadow-brand-navy/10 sm:p-6">
      {/* Dashboard Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs text-brand-slate">Overview</p>
          <h3 className="text-lg font-bold text-brand-navy">
            Financial Profile
          </h3>
        </div>

        <Badge className="bg-brand-teal-light text-brand-teal">
          Demo Preview
        </Badge>
      </div>

      {/* Assessment Card */}
      <div className="rounded-xl bg-brand-navy p-5 text-white">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-300">
            Alternative Assessment
          </span>
          <ShieldCheck className="text-emerald-300" />
        </div>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="text-4xl font-bold">82/100</p>
            <p className="mt-1 text-xs text-slate-300">
              Illustrative prototype index
            </p>
          </div>

          <Badge className="bg-emerald-400/20 text-emerald-200">
            Sample
          </Badge>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-[82%] rounded-full bg-emerald-400" />
        </div>
      </div>

      {/* Financial Summary */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-brand-background p-4">
          <TrendingUp className="mb-3 h-5 w-5 text-brand-teal" />
          <p className="text-xs text-brand-slate">Income Stability</p>
          <p className="mt-1 text-xl font-bold text-brand-navy">90/100</p>
        </div>

        <div className="rounded-xl bg-brand-background p-4">
          <Globe2 className="mb-3 h-5 w-5 text-brand-teal" />
          <p className="text-xs text-brand-slate">Financial History</p>
          <p className="mt-1 text-xl font-bold text-brand-navy">
            International
          </p>
        </div>
      </div>

      {/* Verification */}
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-brand-border p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-teal-light">
          <ShieldCheck className="text-brand-teal" />
        </div>

        <div>
          <p className="text-sm font-semibold text-brand-navy">
            Verification workflow
          </p>
          <p className="text-xs text-brand-slate">
            Sample application interface
          </p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        {/* Left Content */}
        <div>
          <Badge className="mb-6 gap-2 bg-brand-teal-light px-3 py-1 text-brand-teal">
            <Globe2 size={14} />
            Cross-border financial intelligence
          </Badge>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
            Your financial history
            <span className="text-brand-teal"> travels with you.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-brand-slate sm:text-lg">
            Make international financial history more accessible.
            CrossCred brings together foreign income,
            banking records and credit information to support
            alternative underwriting for immigrants and expats.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#get-started"
              className={buttonVariants({
                size: "lg",
                className: "bg-brand-teal text-white hover:bg-brand-teal/90",
              })}
            >
              Explore CrossCred
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>

            <Link
              href="#how-it-works"
              className={buttonVariants({
                size: "lg",
                variant: "outline",
                className: "border-brand-border text-brand-navy",
              })}
            >
              How It Works
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-brand-slate">
            <span className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-brand-teal" />
              Consent-based data workflows
            </span>

            <span className="flex items-center gap-2">
              <Globe2 size={16} className="text-brand-teal" />
              International financial data
            </span>
          </div>
        </div>

        {/* Right Dashboard Preview */}
        <div className="relative">
          <div className="absolute -inset-8 -z-10 rounded-full bg-brand-teal/10 blur-3xl" />

          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}