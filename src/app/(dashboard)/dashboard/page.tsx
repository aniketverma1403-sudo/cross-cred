import Link from "next/link";

import {
  UserRound,
  Files,
  ShieldCheck,
  Landmark,
  ArrowRight,
  Globe2,
  TrendingUp,
  Clock3,
} from "lucide-react";

import { PageTitle } from "@/components/ui/dashboard/page-title";
import { StatCard } from "@/components/ui/dashboard/stat-card";
import { SectionCard } from "@/components/ui/dashboard/section-card";
import { StatusBadge } from "@/components/ui/dashboard/status-badge";

import {
  applicant,
  dashboardStats,
  documents,
  financialAccounts,
  verificationSteps,
} from "@/lib/dashboard-data";

const icons = {
  profile: UserRound,
  documents: Files,
  verification: ShieldCheck,
  records: Landmark,
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      <PageTitle
        eyebrow="APPLICANT WORKSPACE"
        title={`Welcome back, ${applicant.name.split(" ")[0]}`}
        description="Here's an overview of your international financial profile and verification activity."
      >
        <Link
          href="/dashboard/profile"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-teal px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-teal/90"
        >
          View Profile
          <ArrowRight size={16} />
        </Link>
      </PageTitle>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => {
          const Icon = icons[stat.type as keyof typeof icons];

          return (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              description={stat.description}
              icon={Icon}
            />
          );
        })}
      </div>

      {/* Profile Progress */}
      <SectionCard
        title="Complete your financial profile"
        description="A more complete profile helps prepare your financial assessment."
        action={
          <Link
            href="/dashboard/profile"
            className="text-sm font-semibold text-brand-teal hover:underline"
          >
            Complete Profile
          </Link>
        }
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-[7px] border-brand-teal-light">
            <span className="text-xl font-bold text-brand-navy">
              75%
            </span>
          </div>

          <div className="flex-1">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium text-brand-navy">
                Profile completion
              </span>
              <span className="text-brand-slate">75 of 100</span>
            </div>

            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[75%] rounded-full bg-brand-teal" />
            </div>

            <p className="mt-3 text-sm text-brand-slate">
              Add your remaining financial details to improve profile completeness.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Main Grid */}
      <div className="grid gap-6 xl:grid-cols-2">

        {/* Accounts */}
        <SectionCard
          title="International financial accounts"
          description="Your sample connected financial records"
          action={
            <Link
              href="/dashboard/financial-history"
              className="text-sm font-medium text-brand-teal"
            >
              View all
            </Link>
          }
        >
          <div className="space-y-5">
            {financialAccounts.map((account) => (
              <div
                key={account.bank}
                className="flex flex-col gap-3 border-b border-brand-border pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-teal-light text-brand-teal">
                    <Landmark size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-brand-navy">
                      {account.bank}
                    </p>

                    <p className="mt-1 text-xs text-brand-slate">
                      {account.country} · {account.currency}
                    </p>
                  </div>
                </div>

                <StatusBadge status={account.status as "Verified" | "In Review" | "Pending"} />
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Verification */}
        <SectionCard
          title="Verification progress"
          description="Track your financial verification workflow"
          action={
            <Link
              href="/dashboard/verification"
              className="text-sm font-medium text-brand-teal"
            >
              View details
            </Link>
          }
        >
          <div className="space-y-5">
            {verificationSteps.slice(0, 4).map((step, index) => (
              <div key={step.title} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-teal-light text-sm font-semibold text-brand-teal">
                    {index + 1}
                  </div>

                  {index !== 3 && (
                    <div className="mt-1 h-6 w-px bg-brand-border" />
                  )}
                </div>

                <div className="min-w-0 flex-1 pb-3">
                  <p className="text-sm font-semibold text-brand-navy">
                    {step.title}
                  </p>

                  <p className="mt-1 text-xs text-brand-slate">
                    {step.description}
                  </p>
                </div>

                <StatusBadge status={step.status as "Completed" | "In Review" | "Pending" | "Not Started"} />
              </div>
            ))}
          </div>
        </SectionCard>

      </div>

      {/* Documents */}
      <SectionCard
        title="Recent documents"
        description="Recently added financial documents"
        action={
          <Link
            href="/dashboard/documents"
            className="text-sm font-medium text-brand-teal"
          >
            View all
          </Link>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-150 text-left text-sm">
            <thead>
              <tr className="border-b border-brand-border text-xs text-brand-slate">
                <th className="pb-4 font-medium">Document</th>
                <th className="pb-4 font-medium">Category</th>
                <th className="pb-4 font-medium">Uploaded</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {documents.slice(0, 3).map((doc) => (
                <tr key={doc.name} className="border-b border-brand-border last:border-0">
                  <td className="py-4 font-medium text-brand-navy">
                    <div className="flex items-center gap-2">
                      <Files size={17} className="text-brand-teal" />
                      {doc.name}
                    </div>
                  </td>

                  <td className="py-4 text-brand-slate">
                    {doc.category}
                  </td>

                  <td className="py-4 text-brand-slate">
                    {doc.date}
                  </td>

                  <td className="py-4">
                    <StatusBadge status={doc.status as "Verified" | "Pending" | "In Review"} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Informational card */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-brand-navy p-5 text-white sm:col-span-2">
          <Globe2 className="mb-4 text-emerald-300" size={27} />

          <h3 className="text-lg font-semibold">
            Financial history without borders
          </h3>

          <p className="mt-2 max-w-lg text-sm leading-6 text-slate-300">
            CrossCred brings together international financial records to help build a more complete financial profile.
          </p>

          <Link
            href="/dashboard/financial-history"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-300"
          >
            Explore financial history
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-5">
          <Clock3 className="mb-4 text-brand-teal" size={26} />

          <h3 className="font-semibold text-brand-navy">
            What's next?
          </h3>

          <p className="mt-2 text-sm leading-6 text-brand-slate">
            Review pending documents and complete your profile.
          </p>

          <Link
            href="/dashboard/documents"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-teal"
          >
            Review documents
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

    </div>
  );
}
