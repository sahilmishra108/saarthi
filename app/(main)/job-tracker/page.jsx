import { Briefcase } from "lucide-react";
import JobTracker from "./_components/job-tracker";
import PageHeader from "@/components/page-header";

export const metadata = { title: "Job Tracker" };

export default function JobTrackerPage() {
  return (
    <>
      <PageHeader
        icon={Briefcase}
        eyebrow="Pipeline"
        title="Job Tracker"
        description="Track your applications, interviews and follow-ups, with AI-powered insights on what to do next."
      />
      <div className="surface-panel p-4 sm:p-6 md:p-8">
        <JobTracker />
      </div>
    </>
  );
}
