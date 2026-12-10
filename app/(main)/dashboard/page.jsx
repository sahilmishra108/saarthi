import { getIndustryInsights } from "@/actions/dashboard";
import DashboardClient from "./_component/dashboard-client";

export const metadata = { title: "Industry Insights" };

export default async function DashboardPage() {
  const insights = await getIndustryInsights();

  return (
    <>
      <DashboardClient insights={insights} />
    </>
  );
}
