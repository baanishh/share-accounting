import DashboardPage from "./_components/page-content";
import { getServerData } from "@/services/server-api";

export default async function Page() {
  const res = await getServerData("/admin/dashboard/stats", {});
  const stats = res?.data || [];

  return <DashboardPage stats={stats} />;
}
