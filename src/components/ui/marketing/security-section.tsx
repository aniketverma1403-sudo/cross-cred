
import {
  ShieldCheck,
  LockKeyhole,
  UserCheck,
  FileClock,
} from "lucide-react";

import { Container } from "@/components/ui/common/container";

const securityFeatures = [
  {
    icon: LockKeyhole,
    title: "Protected Financial Information",
    description:
      "Sensitive financial records should be protected through appropriate encryption and secure storage.",
  },
  {
    icon: UserCheck,
    title: "Consent-Based Access",
    description:
      "Applicants should understand and authorize how their financial information is collected and shared.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Permissions",
    description:
      "Applicants, administrators and financial partners receive access according to their permissions.",
  },
  {
    icon: FileClock,
    title: "Audit and Activity Records",
    description:
      "Important data access and verification activities can be recorded for accountability.",
  },
];

export function SecuritySection() {
  return (
    <section
      id="security"
      className="bg-brand-navy py-24 text-white"
    >
      <Container>

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Left Content */}
          <div>
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <ShieldCheck
                size={30}
                className="text-emerald-300"
              />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-emerald-300">
              Security and privacy
            </p>

            <h2 className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
              Financial trust starts with responsible data handling.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
              Financial information deserves careful protection.
              CrossCred is designed around secure data handling,
              transparent consent and controlled access.
            </p>

            <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-emerald-300" />

                <p className="font-semibold">
                  Security-first architecture
                </p>
              </div>

              <p className="mt-2 text-sm leading-7 text-slate-300">
                Security controls will be implemented and tested
                throughout the application development process.
              </p>
            </div>
          </div>

          {/* Right Feature List */}
          <div className="grid gap-4 sm:grid-cols-2">

            {securityFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
                >
                  <Icon
                    size={26}
                    className="mb-5 text-emerald-300"
                  />

                  <h3 className="text-base font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {feature.description}
                  </p>
                </div>
              );
            })}

          </div>

        </div>
      </Container>
    </section>
  );
}
