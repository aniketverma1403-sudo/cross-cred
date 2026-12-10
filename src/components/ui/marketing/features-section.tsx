
import {
  Globe2,
  FileCheck2,
  Wallet,
  ChartNoAxesCombined,
  ShieldCheck,
  Code2,
  ArrowUpRight,
} from "lucide-react";

import { Container } from "@/components/ui/common/container";

const features = [
  {
    icon: Globe2,
    title: "Cross-Border Financial Data",
    description:
      "Bring together financial information from an applicant's previous country of residence.",
  },
  {
    icon: FileCheck2,
    title: "Document Verification",
    description:
      "Organize bank statements, proof of income and supporting financial documents.",
  },
  {
    icon: Wallet,
    title: "Foreign Income Analysis",
    description:
      "Analyze income records and financial activity across different currencies.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Alternative Assessment",
    description:
      "Generate explainable financial assessments using configurable evaluation factors.",
  },
  {
    icon: ShieldCheck,
    title: "Consent and Data Security",
    description:
      "Manage applicant permissions, access controls and financial data workflows.",
  },
  {
    icon: Code2,
    title: "Developer-Friendly API",
    description:
      "Enable authorized financial partners to integrate assessment data into their systems.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-brand-background py-24"
    >
      <Container>

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-teal">
            Platform capabilities
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Financial intelligence without borders.
          </h2>

          <p className="mt-4 text-base leading-7 text-brand-slate">
            A unified workflow for collecting, reviewing and
            analyzing international financial information.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-brand-border bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-teal/40 hover:shadow-xl hover:shadow-brand-navy/5"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-teal-light text-brand-teal">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-semibold text-brand-navy">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-brand-slate">
                  {feature.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-brand-teal">
                  Learn more
                  <ArrowUpRight
                    size={16}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            );
          })}

        </div>
      </Container>
    </section>
  );
}
