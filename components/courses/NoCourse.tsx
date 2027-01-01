import Link from "next/link";

export function NoCourse() {
  return (
    <main className="page">
      <h1>This course isn&apos;t here</h1>
      <p className="lead">The courses you make are kept only in the browser you made them in.</p>
      <Link className="btn btn-primary mt-4" href="/courses">Open My courses</Link>
    </main>
  );
}
