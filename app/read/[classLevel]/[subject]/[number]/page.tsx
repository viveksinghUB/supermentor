import { redirect } from "next/navigation";

/** The book is the chapter page now. Links shared before that still open it. */
export default async function OldReadPage({ params }: { params: Promise<{ classLevel: string; subject: string; number: string }> }) {
  const { classLevel, subject, number } = await params;
  redirect(`/chapter/${encodeURIComponent(classLevel)}/${encodeURIComponent(decodeURIComponent(subject))}/${encodeURIComponent(number)}`);
}
