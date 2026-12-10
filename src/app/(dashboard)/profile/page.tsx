
"use client";

import { useState } from "react";
import { Pencil, Save, UserRound, Globe2, BriefcaseBusiness } from "lucide-react";

import { PageTitle } from "@/components/ui/dashboard/page-title";
import { SectionCard } from "@/components/ui/dashboard/section-card";

import { applicant } from "@/lib/dashboard-data";

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState(applicant);

  function updateField(
    field: keyof typeof profile,
    value: string
  ) {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  const fields = [
    {
      label: "Full Name",
      key: "name",
      value: profile.name,
    },
    {
      label: "Email Address",
      key: "email",
      value: profile.email,
    },
    {
      label: "Country of Origin",
      key: "countryOfOrigin",
      value: profile.countryOfOrigin,
    },
    {
      label: "Current Country",
      key: "currentCountry",
      value: profile.currentCountry,
    },
    {
      label: "Employment Status",
      key: "employmentStatus",
      value: profile.employmentStatus,
    },
    {
      label: "Income Currency",
      key: "incomeCurrency",
      value: profile.incomeCurrency,
    },
  ] as const;

  return (
    <div className="space-y-8">

      <PageTitle
        eyebrow="PERSONAL INFORMATION"
        title="My Profile"
        description="Manage your personal information and international financial background."
      >
        <button
          onClick={() => setEditing(!editing)}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-teal px-4 py-2.5 text-sm font-medium text-white"
        >
          {editing ? <Save size={16} /> : <Pencil size={16} />}
          {editing ? "Save Changes" : "Edit Profile"}
        </button>
      </PageTitle>

      <SectionCard title="Applicant information">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-teal-light text-2xl font-bold text-brand-teal">
            AV
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-navy">
              {profile.name}
            </h2>

            <p className="mt-1 text-sm text-brand-slate">
              {profile.email}
            </p>

            <p className="mt-2 text-xs text-brand-teal">
              Applicant Profile
            </p>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Personal and financial information"
        description="Your basic applicant information"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="mb-2 block text-sm font-medium text-brand-slate">
                {field.label}
              </label>

              <input
                disabled={!editing}
                value={field.value}
                onChange={(event) =>
                  updateField(field.key, event.target.value)
                }
                className="h-11 w-full rounded-lg border border-brand-border bg-white px-3 text-sm text-brand-navy outline-none focus:border-brand-teal disabled:bg-brand-background"
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid gap-5 md:grid-cols-2">
        <SectionCard title="International background">
          <div className="flex items-center gap-3">
            <Globe2 className="text-brand-teal" />

            <div>
              <p className="text-xs text-brand-slate">
                Country of origin
              </p>

              <p className="font-semibold text-brand-navy">
                {profile.countryOfOrigin}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <Globe2 className="text-brand-teal" />

            <div>
              <p className="text-xs text-brand-slate">
                Current residence
              </p>

              <p className="font-semibold text-brand-navy">
                {profile.currentCountry}
              </p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Employment information">
          <div className="flex items-center gap-3">
            <BriefcaseBusiness className="text-brand-teal" />

            <div>
              <p className="text-xs text-brand-slate">
                Employment status
              </p>

              <p className="font-semibold text-brand-navy">
                {profile.employmentStatus}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs text-brand-slate">
              Primary income currency
            </p>

            <p className="mt-1 font-semibold text-brand-navy">
              {profile.incomeCurrency}
            </p>
          </div>
        </SectionCard>
      </div>

    </div>
  );
}
