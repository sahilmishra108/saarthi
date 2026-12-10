import { GraduationCap } from "lucide-react";
import { getAssessments } from "@/actions/interview";
import StatsCards from "./_components/stats-cards";
import PerformanceChart from "./_components/performance-chart";
import QuizList from "./_components/quiz-list";
import PageHeader from "@/components/page-header";

export const metadata = { title: "Interview Prep" };

export default async function InterviewPrepPage() {
  const assessments = await getAssessments();

  return (
    <>
      <PageHeader
        icon={GraduationCap}
        eyebrow="Practice"
        title="Interview Prep"
        description="Master your interviews with AI-powered practice quizzes and instant feedback."
      />
      <div className="space-y-6 sm:space-y-8">
        <StatsCards assessments={assessments} />
        <PerformanceChart assessments={assessments} />
        <QuizList assessments={assessments} />
      </div>
    </>
  );
}
