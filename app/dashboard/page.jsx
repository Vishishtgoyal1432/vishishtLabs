
import Sidebar from "./_components/Sidebar";
import Topbar from "./_components/Topbar";
import StatCard from "./_components/Statcard";
import RecentProjects from "./_components/RecentProjects";
import QuickActions from "./_components/QuickActions";
import SitePreview from "./_components/SitePreview";
import LatestMessages from "./_components/LatestMessages";
import ActivityAndNotes from "./_components/ActivityAndNotes";

const stats = [
  {
    type: "projects",
    value: "5",
    label: "Projects",
    change: "+1 this month",
  },
  {
    type: "skills",
    value: "12",
    label: "Skills",
    change: "+2 this month",
  },
  {
    type: "messages",
    value: "24",
    label: "Messages",
    change: "+5 this month",
  },
  {
    type: "visits",
    value: "1.2K",
    label: "Site Visits",
    change: "+18% this month",
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#070C11] text-white">
      <Sidebar />

      <main className="min-h-screen md:ml-[270px]">
        <Topbar />

        <div className="space-y-6 p-5 sm:p-6 lg:p-7">
          {/* Page heading */}
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">
                Hey Vishisht 👋
              </h1>

              <p className="mt-2 text-sm text-slate-400">
                Here&apos;s an overview of your portfolio and activity.
              </p>
            </div>

            <div className="sm:text-right">
              <p className="text-sm text-slate-300">
                Your Dashboard
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Keep building. You&apos;re doing great.
              </p>
            </div>
          </section>

          {/* Statistics */}
          <section
            aria-label="Portfolio statistics"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {stats.map((stat) => (
              <StatCard
                key={stat.type}
                {...stat}
              />
            ))}
          </section>
          

{/* Main row: Projects + Quick Actions + Site Preview */}
<section className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[1.8fr_1fr]">
  <RecentProjects />

  <div className="flex min-w-0 flex-col gap-5">
    <QuickActions />
    <SitePreview />
  </div>
</section>

{/* Bottom row: Messages + Activity + Notes */}
<section className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3">
  <LatestMessages />

  <div className="min-w-0 xl:col-span-2">
    <ActivityAndNotes />
  </div>
</section>


        </div>
      </main>
    </div>
  );
}
