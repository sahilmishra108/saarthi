"use client";

import { LineChart } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import DashboardView from "./dashboard-view";
import PageHeader from "@/components/page-header";

export default function DashboardClient({ insights }) {
  const { t } = useTranslation();

  return (
    <>
      <PageHeader
        icon={LineChart}
        eyebrow="Market intelligence"
        title={t("dashboard.title")}
        description="Stay ahead with the latest trends, salary ranges and in-demand skills in your industry."
      />
      <div>
        <DashboardView insights={insights} />
      </div>
    </>
  );
}
