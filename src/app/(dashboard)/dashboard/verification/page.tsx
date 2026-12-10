import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  Circle,
} from "lucide-react";

import { PageTitle } from "@/components/ui/dashboard/page-title";
import { SectionCard } from "@/components/ui/dashboard/section-card";
import { StatusBadge } from "@/components/ui/dashboard/status-badge";

import { verificationSteps } from "@/lib/dashboard-data";

const iconMap = {
  Completed: CheckCircle2,
  "In Review": Clock,
  Pending: Circle,
  "Not Started": Circle,
};

export default function VerificationPage() {
  const completed = verificationSteps.filter(
    (step) => step.status === "Completed"
  ).length;

  const progress = Math.round(
    (completed / verificationSteps.length) * 100
  );

  return (
    <div className="space-y-8">

      <PageTitle
        eyebrow="VERIFICATION CENTER"
        title="Verification Progress"
        description="Follow the different stages of your financial profile verification."
      />

      {/* Overall Progress */}
      <div className="rounded-xl bg-brand-navy p-6 text-white sm:p-8">
        <div className="flex items-center gap-3">
          <ShieldCheck size={28} className="text-emerald-300" />

          <div>
            <h2 className="font-semibold">
              Verification overview
            </h2>

            <p className="mt-1 text-xs text-slate-300">
              Sample workflow status
            </p>
          </div>
        </div>

        <div className="mt-7 flex items-end justify-between">
          <div>
            <p className="text-sm text-slate-300">
              Completed steps
            </p>

            <p className="mt-2 text-4xl font-bold">
              {progress}%
            </p>
          </div>

          <p className="text-sm text-slate-300">
            {completed} of {verificationSteps.length} steps
          </p>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-emerald-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Steps */}
      <SectionCard
        title="Verification workflow"
        description="The stages involved in preparing your financial profile"
      >
        <div className="space-y-7">
          {verificationSteps.map((step, index) => {
            const Icon =
              iconMap[step.status as keyof typeof iconMap];

            return (
              <div key={step.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-teal-light text-brand-teal">
                    <Icon size={21} />
                  </div>

                  {index !== verificationSteps.length - 1 && (
                    <div className="mt-2 h-10 w-px bg-brand-border" />
                  )}
                </div>

                <div className="min-w-0 flex-1 pb-3">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-semibold text-brand-navy">
                        {step.title}
                      </h3>

                      <p className="mt-1 text-sm text-brand-slate">
                        {step.description}
                      </p>
                    </div>

                    <StatusBadge
                      status={step.status as "Completed" | "In Review" | "Pending" | "Not Started"}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SectionCard>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
        <h3 className="font-semibold text-amber-800">
          Verification information
        </h3>

        <p className="mt-2 text-sm leading-6 text-amber-700">
          These statuses are demonstration data. No identity checks,
          bank verification or financial institution review has
          actually taken place.
        </p>
      </div>

    </div>
  );
}
