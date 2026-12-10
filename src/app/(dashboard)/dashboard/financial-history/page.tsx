import {
  Landmark,
  Globe2,
  Wallet,
  ArrowUpRight,
} from "lucide-react";

import { PageTitle } from "@/components/ui/dashboard/page-title";
import { SectionCard } from "@/components/ui/dashboard/section-card";
import { StatusBadge } from "@/components/ui/dashboard/status-badge";

import { financialAccounts } from "@/lib/dashboard-data";

export default function FinancialHistoryPage() {
  return (
    <div className="space-y-8">

      <PageTitle
        eyebrow="INTERNATIONAL FINANCIAL DATA"
        title="Financial History"
        description="Review financial accounts and records from different countries."
      >
        <button className="rounded-lg bg-brand-teal px-4 py-2.5 text-sm font-medium text-white">
          Add Financial Record
        </button>
      </PageTitle>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-brand-border bg-white p-5">
          <Landmark className="text-brand-teal" size={23} />
          <p className="mt-4 text-sm text-brand-slate">Financial Accounts</p>
          <h3 className="mt-1 text-2xl font-bold text-brand-navy">3</h3>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-5">
          <Globe2 className="text-brand-teal" size={23} />
          <p className="mt-4 text-sm text-brand-slate">Countries Represented</p>
          <h3 className="mt-1 text-2xl font-bold text-brand-navy">3</h3>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-5">
          <Wallet className="text-brand-teal" size={23} />
          <p className="mt-4 text-sm text-brand-slate">Currencies</p>
          <h3 className="mt-1 text-2xl font-bold text-brand-navy">3</h3>
        </div>
      </div>

      <SectionCard
        title="International bank accounts"
        description="Demonstration records for your financial profile"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-162.5 text-left text-sm">
            <thead>
              <tr className="border-b border-brand-border text-xs text-brand-slate">
                <th className="pb-4 font-medium">Institution</th>
                <th className="pb-4 font-medium">Country</th>
                <th className="pb-4 font-medium">Account Type</th>
                <th className="pb-4 font-medium">Currency</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {financialAccounts.map((account) => (
                <tr
                  key={account.bank}
                  className="border-b border-brand-border last:border-0"
                >
                  <td className="py-5 font-semibold text-brand-navy">
                    <div className="flex items-center gap-2">
                      <Landmark size={18} className="text-brand-teal" />
                      {account.bank}
                    </div>
                  </td>

                  <td className="py-5 text-brand-slate">
                    {account.country}
                  </td>

                  <td className="py-5 text-brand-slate">
                    {account.type}
                  </td>

                  <td className="py-5 font-medium text-brand-navy">
                    {account.currency}
                  </td>

                  <td className="py-5">
                    <StatusBadge status={account.status as "Verified" | "In Review" | "Pending"} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard
        title="Understanding international financial history"
        description="Why these records matter"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-brand-navy">
              Foreign financial history
            </h3>

            <p className="mt-2 text-sm leading-6 text-brand-slate">
              Previous banking relationships and financial records can help provide additional context about an applicant's financial background.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-brand-navy">
              Cross-border financial information
            </h3>

            <p className="mt-2 text-sm leading-6 text-brand-slate">
              Records from different countries may require normalization of currencies, dates and financial reporting formats before assessment.
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 text-xs text-brand-slate">
          <ArrowUpRight size={15} className="text-brand-teal" />
          Sample data only. No bank connections are currently active.
        </div>
      </SectionCard>

    </div>
  );
}
