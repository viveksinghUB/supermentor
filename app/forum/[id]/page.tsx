import type { Metadata } from "next";
import { ForumThread } from "@/components/forum/ForumThread";
import { forumSetup } from "@/lib/forum/server";

export const metadata: Metadata = { title: "Discussion · RajSchoolSuperMentor" };
export const dynamic = "force-dynamic";

export default async function ThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ForumThread key={id} id={id} shared={forumSetup().shared} />;
}
