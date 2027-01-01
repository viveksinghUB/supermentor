import type { Metadata } from "next";
import { ForumList } from "@/components/forum/ForumList";
import { forumSetup } from "@/lib/forum/server";

export const metadata: Metadata = { title: "Discussion forum · RajSchoolSuperMentor" };
export const dynamic = "force-dynamic";

export default function ForumPage() {
  return <ForumList shared={forumSetup().shared} />;
}
