import { Link } from "react-router-dom";
import {
  Briefcase,
  Images,
  MessageSquareQuote,
  type LucideIcon,
} from "lucide-react";
import PageHeader from "../../../components/admin/PageHeader";
import { LoadingBlock } from "../../../components/admin/ui";
import { useAuth } from "../../../context/AuthContext";
import useApi from "../../../hooks/useApi";
import type { DashboardData } from "../../../types/models";

const STATS: Array<{
  key: keyof DashboardData["counts"];
  label: string;
  icon: LucideIcon;
  to: string;
}> = [
  { key: "projects", label: "Projects", icon: Images, to: "/admin/projects" },
  {
    key: "services",
    label: "Services",
    icon: Briefcase,
    to: "/admin/services",
  },
  {
    key: "testimonials",
    label: "Testimonials",
    icon: MessageSquareQuote,
    to: "/admin/testimonials",
  },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { data, error, loading } = useApi<DashboardData>("/admin/dashboard");

  return (
    <>
      <PageHeader
        title={`Welcome back, ${user?.name?.split(" ")[0] ?? ""}`}
        description="Here’s what’s on the website right now."
      />

      {loading && <LoadingBlock />}
      {error && <p className="text-sm text-red-600">{error.message}</p>}

      {data && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STATS.map(({ key, label, icon: Icon, to }) => (
              <Link
                key={key}
                to={to}
                className="group rounded-xl bg-white p-4 shadow-xs ring-1 ring-slate-200 transition hover:ring-brand"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">{label}</p>
                  <Icon
                    aria-hidden
                    className="size-4 text-slate-400 group-hover:text-brand-dark"
                  />
                </div>
                <p className="mt-2 text-3xl font-semibold text-slate-900 tabular-nums">
                  {data.counts[key]}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
