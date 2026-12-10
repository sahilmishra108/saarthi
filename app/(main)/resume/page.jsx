import { FileText } from "lucide-react";
import { getResume } from "@/actions/resume";
import ResumeBuilder from "./_components/resume-builder";
import PageHeader from "@/components/page-header";

export const metadata = { title: "Resume Builder" };

export default async function ResumePage() {
  const resume = await getResume();

  return (
    <>
      <PageHeader
        icon={FileText}
        eyebrow="Resume"
        title="Resume Builder"
        description="Create a professional, ATS-ready resume that stands out, with AI suggestions at every step."
      />
      <div className="surface-panel p-4 sm:p-6 md:p-8">
        <ResumeBuilder initialContent={resume?.content} />
      </div>
    </>
  );
}
