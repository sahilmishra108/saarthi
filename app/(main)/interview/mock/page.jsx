import { Target } from "lucide-react";
import Quiz from "../_components/quiz";
import PageHeader from "@/components/page-header";

export const metadata = { title: "Mock Interview" };

export default function MockInterviewPage() {
  return (
    <>
      <PageHeader
        backHref="/interview"
        backLabel="Back to interview prep"
        icon={Target}
        eyebrow="Mock interview"
        title="Mock Interview"
        description="Test your knowledge with industry-specific questions."
      />
      <Quiz />
    </>
  );
}
