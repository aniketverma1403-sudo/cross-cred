
import { cn } from "@/lib/utils";

type Status =
  | "Completed"
  | "Pending"
  | "In Review"
  | "Verified"
  | "Rejected"
  | "Not Started";

interface StatusBadgeProps {
  status: Status;
}

const statusStyles: Record<Status, string> = {
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  "In Review": "bg-blue-50 text-blue-700 border-blue-200",
  Verified: "bg-teal-50 text-teal-700 border-teal-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
  "Not Started": "bg-slate-100 text-slate-600 border-slate-200",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        statusStyles[status]
      )}
    >
      {status}
    </span>
  );
}
