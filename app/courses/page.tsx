"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "@/components/courses/courses.module.css";
import { courseLabel } from "@/components/courses/useCourse";
import { LineIcon } from "@/components/LineIcon";
import { readCourses, removeCourse } from "@/lib/courses/mine";
import type { Course } from "@/lib/courses/types";

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>();
  useEffect(() => setCourses(readCourses()), []);

  return (
    <main className={`page page-enter ${styles.narrow}`}>
      <h1>My courses</h1>
      <p className="lead">Turn a chapter you have as a PDF into short lessons, quick checks, a formula sheet and a test.</p>
      <Link className="btn btn-primary mt-4" href="/courses/new">Make a course from a PDF</Link>
      {courses?.length === 0 && <p className="lead mt-6">Courses you make are kept here, in this browser.</p>}
      <ul className={styles.list}>
        {courses?.map((course) => (
          <li key={course.id}>
            <Link className="chapter-row" href={`/courses/open?id=${course.id}`}>
              <span className="chapter-number">{course.rich.sections.length}</span>
              <span>
                <strong lang={course.lang}>{course.rich.name}</strong>
                <span className="chapter-status">
                  {courseLabel(course)} · {course.rich.sections.length} {course.rich.sections.length === 1 ? "part" : "parts"} · Made by AI
                </span>
              </span>
              <span className="chapter-go"><LineIcon name="right" /></span>
            </Link>
            <button
              type="button"
              className="icon-btn"
              aria-label={`Remove ${course.rich.name}`}
              onClick={() => {
                // Making it again costs a call to the AI and a few minutes, so ask first.
                if (!window.confirm(`Remove "${course.rich.name}"? You would have to make it again from the PDF.`)) return;
                removeCourse(course.id);
                setCourses(readCourses());
              }}
            >
              <LineIcon name="close" />
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
