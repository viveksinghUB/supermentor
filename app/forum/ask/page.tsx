import type { Metadata } from "next";
import { AskForm } from "@/components/forum/AskForm";
import { forumSetup } from "@/lib/forum/server";

export const metadata: Metadata = { title: "Ask a question · RajSchoolSuperMentor" };
export const dynamic = "force-dynamic";

export default function AskPage() {
  return <AskForm shared={forumSetup().shared} />;
}
