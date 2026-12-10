
import Link from "next/link";
import { Globe, ArrowLeftRight } from "lucide-react";

interface LogoProps {
  compact?: boolean;
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5"
      aria-label="CrossCred home"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal text-white">
        <Globe size={25} strokeWidth={1.8} />
        <ArrowLeftRight
          size={13}
          strokeWidth={2.5}
          className="absolute"
        />
      </span>

      {!compact && (
        <span className="text-2xl font-bold tracking-tight text-brand-navy">
          Cross<span className="text-brand-teal">Cred</span>
        </span>
      )}
    </Link>
  );
}
