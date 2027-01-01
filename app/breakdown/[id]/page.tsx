import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProblemView } from "@/components/breakdown/ProblemView";
import { getProblem, PROBLEMS } from "@/lib/breakdown";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PROBLEMS.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const problem = getProblem((await params).id);
  return problem ? { title: `${problem.title} · RajSchoolSuperMentor` } : {};
}

export default async function ProblemPage({ params }: Props) {
  const problem = getProblem((await params).id);
  if (!problem) notFound();
  return <ProblemView key={problem.id} problem={problem} />;
}
