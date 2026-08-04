import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ClipboardList,
  FolderOpen,
  Hourglass,
  Loader2,
  PlusCircle,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsCard from "@/components/dashboard/StatsCard";
import SectionCard from "@/components/dashboard/SectionCard";
import LoadingSkeleton from "@/components/dashboard/LoadingSkeleton";
import Button from "@/components/common/Button/Button";
import DashboardQuickActions from "@/components/shared/DashboardQuickActions";
import WorkloadProgress from "@/components/shared/WorkloadProgress";

import adminService from "@/services/adminService";
import useAuth from "@/hooks/useAuth";

const QUICK_ACTIONS = [
  {
    title: "Manage users",
    description: "Citizens and staff accounts",
    icon: Users,
    path: "/admin/users",
  },
  {
    title: "Create staff user",
    description: "Add officers or managers",
    icon: PlusCircle,
    path: "/admin/users/new",
  },
  {
    title: "Departments",
    description: "Configure city departments",
    icon: Building2,
    path: "/admin/departments",
  },
];

const WORKLOAD_STAGES = [
  { key: "openComplaints", label: "Open", tone: "bg-amber-500" },
  { key: "underReviewComplaints", label: "Under Review", tone: "bg-sky-500" },
  { key: "assignedComplaints", label: "Assigned", tone: "bg-teal-500" },
  { key: "inProgressComplaints", label: "In Progress", tone: "bg-brand-600" },
  { key: "resolvedComplaints", label: "Resolved", tone: "bg-green-600" },
];

const Dashboard = () => {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState({
    totalComplaints: 0,
    openComplaints: 0,
    underReviewComplaints: 0,
    assignedComplaints: 0,
    inProgressComplaints: 0,
    resolvedComplaints: 0,
    criticalComplaints: 0,
    totalCitizens: 0,
    totalOfficers: 0,
    totalDepartmentManagers: 0,
    totalDepartments: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const response = await adminService.getDashboard();

      setDashboard(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const complaintCards = [
    {
      title: "Total Complaints",
      value: dashboard.totalComplaints,
      icon: ClipboardList,
      color: "blue",
      subtitle: "Platform-wide",
    },
    {
      title: "Open",
      value: dashboard.openComplaints,
      icon: FolderOpen,
      color: "purple",
      subtitle: "Awaiting intake",
    },
    {
      title: "Under Review",
      value: dashboard.underReviewComplaints,
      icon: Hourglass,
      color: "orange",
      subtitle: "In assessment",
    },
    {
      title: "Assigned",
      value: dashboard.assignedComplaints,
      icon: UserCheck,
      color: "teal",
      subtitle: "With officers",
    },
    {
      title: "In Progress",
      value: dashboard.inProgressComplaints,
      icon: Loader2,
      color: "blue",
      subtitle: "Active field work",
    },
    {
      title: "Resolved",
      value: dashboard.resolvedComplaints,
      icon: CheckCircle2,
      color: "green",
      subtitle: "Successfully closed",
    },
    {
      title: "Critical",
      value: dashboard.criticalComplaints,
      icon: AlertTriangle,
      color: "red",
      subtitle: "Needs attention",
    },
  ];

  const platformCards = [
    {
      title: "Citizens",
      value: dashboard.totalCitizens,
      icon: Users,
      color: "blue",
      subtitle: "Registered accounts",
    },
    {
      title: "Officers",
      value: dashboard.totalOfficers,
      icon: ShieldCheck,
      color: "teal",
      subtitle: "Field staff",
    },
    {
      title: "Dept. Managers",
      value: dashboard.totalDepartmentManagers,
      icon: UserCheck,
      color: "purple",
      subtitle: "Department leads",
    },
    {
      title: "Departments",
      value: dashboard.totalDepartments,
      icon: Building2,
      color: "orange",
      subtitle: "Active units",
    },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      <DashboardHeader
        title={`Welcome back${user?.firstName ? `, ${user.firstName}` : ""}`}
        subtitle="Platform-wide overview of complaints, staff, and departments."
        action={
          <Link to="/admin/users/new">
            <Button
              leftIcon={<PlusCircle size={18} aria-hidden="true" />}
              className="w-full sm:w-auto"
            >
              Create staff user
            </Button>
          </Link>
        }
      />

      {loading ? (
        <LoadingSkeleton cards={7} />
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {complaintCards.map((card) => (
            <StatsCard key={card.title} {...card} />
          ))}
        </section>
      )}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <SectionCard
            title="Platform overview"
            subtitle="Registered users and departments across CityPulse AI."
            action={
              <Link to="/admin/users">
                <Button size="sm" variant="outline">
                  Manage users
                </Button>
              </Link>
            }
          >
            {loading ? (
              <LoadingSkeleton cards={4} />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {platformCards.map((card) => (
                  <StatsCard key={card.title} {...card} />
                ))}
              </div>
            )}
          </SectionCard>

          <WorkloadProgress
            title="Complaint lifecycle"
            subtitle="How platform complaints are distributed across stages."
            dashboard={dashboard}
            stages={WORKLOAD_STAGES}
            totalKey="totalComplaints"
            resolvedKey="resolvedComplaints"
            loading={loading}
          />
        </div>

        <div className="space-y-6">
          <SectionCard
            title="Quick actions"
            subtitle="Common admin tasks"
          >
            <DashboardQuickActions actions={QUICK_ACTIONS} />
          </SectionCard>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
