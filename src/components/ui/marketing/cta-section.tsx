import Link from "next/link";
import { ArrowRight, Building2, UserRound } from "lucide-react";

import { Container } from "@/components/ui/common/container";
import { buttonVariants } from "@/components/ui/button";

export function CTASection() {
  return (
    <section
      id="get-started"
      className="bg-brand-background py-24"
    >
      <Container>
        <div className="overflow-hidden rounded-3xl bg-brand-teal px-6 py-16 text-white sm:px-12 lg:px-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-emerald-100">
              The future of global financial access
            </p>

            <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
              Your financial journey shouldn't stop at a border.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-emerald-50">
              Discover a more connected approach to international
              financial information and alternative underwriting.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="mailto:hello@crosscred.example?subject=CrossCred%20Platform%20Enquiry"
                className={buttonVariants({
                  size: "lg",
                  className: "bg-white text-brand-teal hover:bg-emerald-50",
                })}
              >
                <UserRound className="mr-2 h-4 w-4" />
                Applicant Enquiry
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>

              <Link
                href="mailto:partners@crosscred.example?subject=CrossCred%20API%20Partnership"
                className={buttonVariants({
                  size: "lg",
                  variant: "outline",
                  className:
                    "border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white",
                })}
              >
                <Building2 className="mr-2 h-4 w-4" />
                Partner Enquiry
              </Link>
            </div>

            <p className="mt-6 text-xs text-emerald-100">
              Prototype platform · Enquiries only · No live financial services yet
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}