const variants = {
  OPEN: "bg-brand-50 text-brand-800 ring-brand-200",

  UNDER_REVIEW: "bg-amber-50 text-amber-800 ring-amber-200",

  ASSIGNED: "bg-sky-50 text-sky-800 ring-sky-200",

  IN_PROGRESS: "bg-cyan-50 text-cyan-800 ring-cyan-200",

  RESOLVED: "bg-green-50 text-green-800 ring-green-200",

  REJECTED: "bg-red-50 text-red-800 ring-red-200",

  CLOSED: "bg-slate-100 text-slate-700 ring-slate-200",

  CRITICAL: "bg-red-50 text-red-800 ring-red-200",

  HIGH: "bg-orange-50 text-orange-800 ring-orange-200",

  MEDIUM: "bg-amber-50 text-amber-800 ring-amber-200",

  LOW: "bg-green-50 text-green-800 ring-green-200",
};

const StatusBadge = ({ status, className = "" }) => {
  const label = status?.replaceAll("_", " ") ?? "Unknown";

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide whitespace-nowrap ring-1 ring-inset ${
        variants[status] ?? "bg-slate-100 text-slate-700 ring-slate-200"
      } ${className}`}
      title={label}
    >
      {label}
    </span>
  );
};

export default StatusBadge;
