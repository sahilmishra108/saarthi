import { getCoverLetters } from "@/actions/cover-letter";
import Link from "next/link";
import { PenBox, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import CoverLetterList from "./_components/cover-letter-list";
import PageHeader from "@/components/page-header";

export const metadata = { title: "Cover Letters" };

export default async function CoverLetterPage() {
  const coverLetters = await getCoverLetters();

  return (
    <>
      <PageHeader
        icon={PenBox}
        eyebrow="Writing"
        title="Cover Letters"
        description="Generate compelling cover letters tailored to every role you apply for."
        actions={
          <Link href="/ai-cover-letter/new">
            <Button className="btn-brand h-11 rounded-full px-6">
              <Plus className="h-4 w-4" />
              New cover letter
            </Button>
          </Link>
        }
      />
      <div className="surface-panel p-4 sm:p-6 md:p-8">
        <CoverLetterList coverLetters={coverLetters} />
      </div>
    </>
  );
}
