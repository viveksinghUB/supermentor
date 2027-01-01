import { readCourse } from "./own";
import type { Course } from "./types";

const KEY = "supermentor.my-courses";
const MOST = 20;

/** Courses this student made, newest first. They are kept only in this browser. */
export function readCourses(): Course[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved.flatMap((item) => readCourse(item) ?? []) : [];
  } catch {
    return [];
  }
}

function write(courses: Course[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(courses));
    return true;
  } catch {
    return false; // Storage is full or blocked.
  }
}

/** Why a course can't be kept, or null once it is. Nothing is dropped to make room. */
export function saveCourse(course: Course): string | null {
  const courses = readCourses();
  if (courses.length >= MOST) return `You have ${MOST} courses. Remove one in My courses, then save this one.`;
  return write([course, ...courses]) ? null : "This browser has no room for the course. Remove an old course or leave private mode, then save again.";
}

export function removeCourse(id: string) {
  write(readCourses().filter((course) => course.id !== id));
  // The book reader's own notes on this course: the parts read and the last page open.
  window.localStorage.removeItem(`supermentor.reader.v1:${id}`);
  window.localStorage.removeItem(`supermentor.book.v1:${id}`);
}
