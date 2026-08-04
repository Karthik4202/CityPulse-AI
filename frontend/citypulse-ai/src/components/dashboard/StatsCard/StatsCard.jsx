import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const colors = {
  blue: {
    bg: "bg-brand-50",
    text: "text-brand-800",
    badge: "text-brand-700",
  },
  green: {
    bg: "bg-green-50",
    text: "text-green-800",
    badge: "text-green-700",
  },
  orange: {
    bg: "bg-amber-50",
    text: "text-amber-800",
    badge: "text-amber-700",
  },
  red: {
    bg: "bg-red-50",
    text: "text-red-800",
    badge: "text-red-700",
  },
  purple: {
    bg: "bg-sky-50",
    text: "text-sky-800",
    badge: "text-sky-700",
  },
  teal: {
    bg: "bg-teal-50",
    text: "text-teal-800",
    badge: "text-teal-700",
  },
};

const StatsCard = ({
  title,
  value,
  icon: Icon,
  color = "blue",
  trend,
  subtitle,
}) => {
  const current = colors[color] || colors.blue;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft-sm transition duration-200 hover:border-brand-200 hover:shadow-soft-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-lg ${current.bg}`}
        >
          {Icon && <Icon size={20} className={current.text} aria-hidden="true" />}
        </div>

        {trend && (
          <div
            className={`flex items-center gap-1 rounded-md bg-slate-50 px-2 py-1 text-xs font-semibold ${current.badge}`}
          >
            {trend}
            <ArrowUpRight size={14} aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="mt-4">
        <p className="text-3xl font-bold tracking-tight text-slate-900">
          {value}
        </p>

        <h3 className="mt-1.5 text-sm font-semibold text-slate-800">{title}</h3>

        {subtitle && (
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default StatsCard;
