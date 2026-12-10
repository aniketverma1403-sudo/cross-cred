import Link from "next/link";

import { Logo } from "@/components/ui/brand/logo";
import { Container } from "@/components/ui/common/container";

import {
  Globe2,
  Mail,
} from "lucide-react";

const COPYRIGHT_YEAR = 2026;

function GitHubIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2A10 10 0 0 0 8.84 21.5C9.34 21.59 9.52 21.28 9.52 21.01C9.52 20.77 9.51 20.13 9.51 19.28C6.73 19.88 6.14 17.94 6.14 17.94C5.68 16.78 5.03 16.47 5.03 16.47C4.12 15.85 5.1 15.86 5.1 15.86C6.1 15.93 6.63 16.89 6.63 16.89C7.52 18.42 8.97 17.98 9.54 17.72C9.63 17.07 9.89 16.63 10.18 16.38C7.96 16.13 5.62 15.27 5.62 11.43C5.62 10.34 6.01 9.44 6.65 8.74C6.55 8.49 6.2 7.46 6.75 6.08C6.75 6.08 7.59 5.81 9.5 7.1C10.3 6.88 11.15 6.77 12 6.76C12.85 6.77 13.7 6.88 14.5 7.1C16.41 5.81 17.25 6.08 17.25 6.08C17.8 7.46 17.45 8.49 17.35 8.74C17.99 9.44 18.38 10.34 18.38 11.43C18.38 15.28 16.03 16.13 13.81 16.37C14.17 16.68 14.49 17.3 14.49 18.24C14.49 19.58 14.48 20.66 14.48 21.01C14.48 21.28 14.66 21.6 15.17 21.5A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 10.67H5.67V18.33H8.34V10.67ZM7 6.83C6.1 6.83 5.38 7.55 5.38 8.44C5.38 9.33 6.1 10.05 7 10.05C7.89 10.05 8.61 9.33 8.61 8.44C8.61 7.55 7.89 6.83 7 6.83ZM18.33 13.86C18.33 11.77 17.21 10.45 15.27 10.45C13.94 10.45 13.23 11.18 12.89 11.72V10.67H10.23C10.26 11.35 10.23 18.33 10.23 18.33H12.89V14.05C12.89 13.82 12.91 13.59 12.98 13.43C13.16 12.98 13.58 12.52 14.28 12.52C15.19 12.52 15.66 13.21 15.66 14.22V18.33H18.33V13.86Z" />
    </svg>
  );
}

const footerGroups = [
  {
    title: "Platform",
    links: [
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Security", href: "#security" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "For Applicants", href: "#get-started" },
      { label: "For Lenders", href: "#get-started" },
      { label: "API Integration", href: "#features" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "About CrossCred", href: "#" },
      { label: "Contact", href: "#get-started" },
      { label: "Documentation", href: "#features" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="inline-block rounded-lg bg-white p-2">
              <Logo />
            </div>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-300">
              Connecting international financial information
              to support more accessible alternative underwriting
              for immigrants and expats.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <Globe2 size={18} className="text-emerald-300" />
              <Mail size={18} className="text-emerald-300" />
              <GitHubIcon className="h-[18px] w-[18px] text-emerald-300" />
              <LinkedInIcon className="h-[18px] w-[18px] text-emerald-300" />
            </div>
          </div>

          {/* Link Groups */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 text-sm font-semibold">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-300 transition hover:text-emerald-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-7 sm:flex-row">
          <p className="text-xs text-slate-400">
            © {COPYRIGHT_YEAR} CrossCred. Prototype project.
          </p>

          <p className="text-xs text-slate-400">
            Financial assessments are informational and do not constitute loan approval.
          </p>
        </div>
      </Container>
    </footer>
  );
}