"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { readCourses } from "@/lib/courses/mine";
import type { Course } from "@/lib/courses/types";

/** The course named in the address. Undefined while it loads, null if this browser doesn't have it. */
export function useCourse() {
  const id = useSearchParams().get("id");
  const [course, setCourse] = useState<Course | null>();
  useEffect(() => setCourse(readCourses().find((item) => item.id === id) ?? null), [id]);
  return course;
}

export function courseLabel(course: Course) {
  return `${course.classLevel ? `Class ${course.classLevel} ` : ""}${course.subject}`;
}
