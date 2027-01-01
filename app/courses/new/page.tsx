import type { Metadata } from "next";
import { MakeCourse } from "@/components/courses/MakeCourse";
import styles from "@/components/courses/courses.module.css";

export const metadata: Metadata = { title: "Make a course from a PDF" };

export default function NewCoursePage() {
  return (
    <main className={`page page-enter ${styles.narrow}`}>
      <h1>Make a course from a PDF</h1>
      <p className="lead">Open a textbook chapter, your notes, an article or a question paper. The AI teaches it in its own words.</p>
      <MakeCourse />
    </main>
  );
}
