
import Link from "next/link";
import { ShieldCheck, Globe2, ArrowRight } from "lucide-react";

import { Logo } from "@/components/ui/brand/logo";
import { Container } from "@/components/ui/common/container";

interface AuthShellProps {
  children: React.ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  return (
    <main className="min-h-screen bg-brand-background">

      {/* Top Navigation */}
      <header className="border-b border-brand-border bg-white">
        <Container>
          <div className="flex h-20 items-center justify-between">
            <Logo />

            <Link
              href="/"
              className="text-sm font-medium text-brand-slate hover:text-brand-teal"
            >
              Back to website
            </Link>
          </div>
        </Container>
      </header>

      {/* Authentication Layout */}
      <Container>
        <div className="grid min-h-[calc(100vh-80px)] items-center gap-12 py-12 lg:grid-cols-2">

          {/* Left Information Panel */}
          <section className="hidden space-y-8 lg:block">

            <div>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-teal-light">
                <Globe2 className="h-8 w-8 text-brand-teal" />
              </div>

              <h1 className="max-w-xl text-4xl font-bold leading-tight text-brand-navy">
                Your financial history deserves to travel with you.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-8 text-brand-slate">
                Connect international financial information
                and build a more complete financial profile
                with CrossCred.
              </p>
            </div>

            <div className="space-y-5">

              <div className="flex items-start gap-4">
                <ShieldCheck className="mt-1 text-brand-teal" />

                <div>
                  <h3 className="font-semibold text-brand-navy">
                    Secure financial workflows
                  </h3>
                  <p className="mt-1 text-sm text-brand-slate">
                    Designed around responsible data handling.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Globe2 className="mt-1 text-brand-teal" />

                <div>
                  <h3 className="font-semibold text-brand-navy">
                    International financial information
                  </h3>
                  <p className="mt-1 text-sm text-brand-slate">
                    Bring financial records together across borders.
                  </p>
                </div>
              </div>

            </div>

            <div className="rounded-2xl bg-brand-navy p-7 text-white">
              <p className="text-lg font-semibold">
                Financial intelligence without borders.
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                A more connected approach to financial assessment
                for immigrants and expats.
              </p>

              <Link
                href="/"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-300"
              >
                Explore CrossCred
                <ArrowRight size={16} />
              </Link>
            </div>

          </section>

          {/* Right Form Panel */}
          <section className="mx-auto w-full max-w-lg">
            {children}
          </section>

        </div>
      </Container>
    </main>
  );
}
