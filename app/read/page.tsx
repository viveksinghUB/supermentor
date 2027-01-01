import type { Metadata } from "next";
import Link from "next/link";
import { BookCover } from "@/components/BookCover";
import { bookChapters, bookHref } from "@/lib/books";

export const metadata: Metadata = { title: "Read the book · RajSchoolSuperMentor" };

export default function ReadListPage() {
  return (
    <main className="page page-enter">
      <h1>Read the book</h1>
      <p className="lead">Turn the pages of a chapter in English or Hindi, or open the NCERT PDF you downloaded.</p>
      <div className="book-shelf">
        {bookChapters().map((chapter) => (
          <Link key={chapter.topicId} className="book-card" href={bookHref(chapter)}>
            <BookCover classLevel={chapter.classLevel} subject={chapter.subject} />
            <span className="book-meta">
              <strong>{chapter.name}</strong>
              <span>Class {chapter.classLevel} {chapter.subject}, chapter {chapter.number}</span>
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
