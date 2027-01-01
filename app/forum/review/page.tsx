import type { Metadata } from "next";
import { ReviewQueue } from "@/components/forum/ReviewQueue";
import { forumSetup } from "@/lib/forum/server";

export const metadata: Metadata = { title: "Check reported posts · RajSchoolSuperMentor" };
export const dynamic = "force-dynamic";

export default function ReviewPage() {
  const { stored, moderated, shared } = forumSetup();
  if (shared) return <ReviewQueue />;
  return (
    <main className="page page-enter">
      <h1>Check reported posts</h1>
      <p className="lead">This opens once the forum is shared between students. Still needed for that:</p>
      <ul className="mt-4 list-disc pl-6">
        {!stored && <li>A database connected to this copy of the app</li>}
        {!moderated && <li>A moderator code, saved as FORUM_MODERATOR_CODE</li>}
      </ul>
    </main>
  );
}
