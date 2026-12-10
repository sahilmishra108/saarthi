import { PenBox } from "lucide-react";
import { getCoverLetter } from "@/actions/cover-letter";
import CoverLetterPreview from "../_components/cover-letter-preview";
import PageHeader from "@/components/page-header";

export default async function EditCoverLetterPage({ params }) {
  const { id } = await params;
  const coverLetter = await getCoverLetter(id);

  return (
    <>
      <PageHeader
        backHref="/ai-cover-letter"
        backLabel="Back to cover letters"
        icon={PenBox}
        eyebrow="Cover letter"
        title={`${coverLetter?.jobTitle ?? ""} at ${coverLetter?.companyName ?? ""}`}
      />
      <CoverLetterPreview content={coverLetter?.content} />
    </>
  );
}
