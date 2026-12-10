import { Sparkles } from "lucide-react";
import CoverLetterGenerator from "../_components/cover-letter-generator";
import PageHeader from "@/components/page-header";

export const metadata = { title: "New Cover Letter" };

export default function NewCoverLetterPage() {
  return (
    <>
      <PageHeader
        backHref="/ai-cover-letter"
        backLabel="Back to cover letters"
        icon={Sparkles}
        eyebrow="AI writer"
        title="Create Cover Letter"
        description="Paste the job description and Vyora drafts a tailored letter in seconds."
      />
      <CoverLetterGenerator />
    </>
  );
}
