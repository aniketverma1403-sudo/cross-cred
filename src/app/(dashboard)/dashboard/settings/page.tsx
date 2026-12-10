"use client";

import { useState } from "react";

import {
  Settings,
  Bell,
  ShieldCheck,
  Globe2,
  Save,
} from "lucide-react";

import { PageTitle } from "@/components/ui/dashboard/page-title";
import { SectionCard } from "@/components/ui/dashboard/section-card";

export default function SettingsPage() {
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    verificationUpdates: true,
    productUpdates: false,
    marketingEmails: false,
  });

  const [language, setLanguage] = useState("English");

  const [saved, setSaved] = useState(false);

  function togglePreference(key: keyof typeof preferences) {
    setPreferences((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));

    setSaved(false);
  }

  function saveSettings() {
    setSaved(true);
  }

  const options = [
    {
      key: "emailNotifications" as const,
      title: "Email Notifications",
      description: "Receive important account notifications.",
    },
    {
      key: "verificationUpdates" as const,
      title: "Verification Updates",
      description: "Receive updates when document statuses change.",
    },
    {
      key: "productUpdates" as const,
      title: "Product Updates",
      description: "Receive information about new platform features.",
    },
    {
      key: "marketingEmails" as const,
      title: "Marketing Emails",
      description: "Receive occasional product announcements.",
    },
  ];

  return (
    <div className="space-y-8">

      <PageTitle
        eyebrow="ACCOUNT PREFERENCES"
        title="Settings"
        description="Manage your account preferences and notification settings."
      />

      {/* Notifications */}
      <SectionCard
        title="Notification Preferences"
        description="Choose which notifications you want to receive"
      >
        <div className="space-y-6">
          {options.map((option) => (
            <div
              key={option.key}
              className="flex items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-brand-navy">
                  {option.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-brand-slate">
                  {option.description}
                </p>
              </div>

              <button
                role="switch"
                aria-checked={preferences[option.key]}
                aria-label={option.title}
                onClick={() => togglePreference(option.key)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  preferences[option.key]
                    ? "bg-brand-teal"
                    : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                    preferences[option.key]
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Language */}
      <SectionCard
        title="Regional Preferences"
        description="Choose your preferred language"
      >
        <div className="max-w-sm">
          <label
            htmlFor="language"
            className="mb-2 block text-sm font-medium text-brand-navy"
          >
            Language
          </label>

          <select
            id="language"
            value={language}
            onChange={(event) => {
              setLanguage(event.target.value);
              setSaved(false);
            }}
            className="h-11 w-full rounded-lg border border-brand-border bg-white px-3 text-sm text-brand-navy outline-none focus:border-brand-teal"
          >
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>
      </SectionCard>

      {/* Security */}
      <SectionCard
        title="Privacy and Security"
        description="Information about your account protection"
      >
        <div className="space-y-5">
          <div className="flex gap-3">
            <ShieldCheck className="text-brand-teal" size={22} />

            <div>
              <h3 className="text-sm font-semibold text-brand-navy">
                Account Security
              </h3>

              <p className="mt-1 text-xs text-brand-slate">
                Authentication and session security will be configured in the backend phase.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Globe2 className="text-brand-teal" size={22} />

            <div>
              <h3 className="text-sm font-semibold text-brand-navy">
                Financial Data Privacy
              </h3>

              <p className="mt-1 text-xs text-brand-slate">
                Financial information access will be governed by consent and authorization controls.
              </p>
            </div>
          </div>
        </div>
      </SectionCard>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <button
          onClick={saveSettings}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-teal px-5 py-3 text-sm font-medium text-white hover:bg-brand-teal/90"
        >
          <Save size={17} />
          Save Preferences
        </button>

        {saved && (
          <p role="status" className="text-sm text-brand-teal">
            Preferences saved for this session.
          </p>
        )}
      </div>

    </div>
  );
}
