
import {
  UserRound,
  FileUp,
  Building2,
  ShieldCheck,
  ChartNoAxesCombined,
  Code2,
  ArrowRight,
} from "lucide-react";

import { Container } from "@/components/ui/common/container";

const steps = [
  {
    number: "01",
    icon: UserRound,
    title: "Create a Profile",
    description:
      "The applicant creates an account and provides their personal and international financial background.",
  },
  {
    number: "02",
    icon: FileUp,
    title: "Submit Financial Data",
    description:
      "Bank statements, proof of income and supporting financial records are submitted.",
  },
  {
    number: "03",
    icon: Building2,
    title: "Connect Financial Sources",
    description:
      "Where supported, authorized integrations can retrieve banking and credit information.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Verify Information",
    description:
      "Financial records are checked and reviewed before being marked as verified.",
  },
  {
    number: "05",
    icon: ChartNoAxesCombined,
    title: "Generate Assessment",
    description:
      "The assessment engine analyzes available financial factors and produces an explainable result.",
  },
  {
    number: "06",
    icon: Code2,
    title: "Share Through API",
    description:
      "Authorized financial partners can access permitted assessment information through secure APIs.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-24"
    >
      <Container>

        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-teal">
            How it works
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            From international records to financial insights.
          </h2>

          <p className="mt-4 text-base leading-7 text-brand-slate">
            A structured process designed to make international
            financial information easier to review and understand.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-brand-border bg-white p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-teal-light text-brand-teal">
                    <Icon size={24} />
                  </div>

                  <span className="text-3xl font-bold text-brand-teal/20">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-brand-navy">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-brand-slate">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="absolute -bottom-5 right-6 hidden text-brand-teal lg:block">
                    <ArrowRight size={18} />
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </Container>
    </section>
  );
}
