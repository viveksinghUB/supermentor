# RajSchoolSuperMentor

RajSchoolSuperMentor helps CBSE students in classes 9 to 12 understand Science, chapter by chapter.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

A student chooses a class and chapter, then understands a topic or practises a unit test. The tutor answers doubts with Claude or NVIDIA Nemotron, using the chapter notes. Without a key it answers from the prepared notes alone.

Progress and results come from the student’s own work in the browser.

## Turn on the AI tutor

1. Get a Claude API key at https://platform.claude.com, or a free NVIDIA key for testing at https://build.nvidia.com.
2. Copy `.env.example` to `.env.local` and put the key after `ANTHROPIC_API_KEY=` or `NVIDIA_API_KEY=`.
3. Restart `npm run dev`.

The key is read only on the server, in `lib/ai`. Never commit it, and never give it a name that starts with `NEXT_PUBLIC_`.

The home page is an open chat, `app/api/mentor`. Its rules for off-topic and sensitive questions are in `lib/mentor/chat.ts`. It may use at most 60% of the day's AI answers, so the chapter tutors keep a share. The server does not save chats. The browser keeps one until its tab closes.

In the chapters, the AI answers typed doubts, Explain, Summarize and "Why does this happen?". Quiz questions, marks and weak spots come from the written chapters, so they stay checked. If the AI is busy or down, the tutor answers from the chapter notes and says so.

## Courses from a PDF

At `/courses` a student opens their own PDF and picks up to 30 pages. The browser draws those pages as pictures and sends them to `app/api/course`, which has Claude plan the course, write each part in its own words, then check it. Nemotron can't do this, because it reads words only.

The check solves every question again without seeing the answer, and looks at each statement beside the pages. What doesn't match is dropped. Mistakes can remain, so every course says that AI made it.

The server keeps neither the pages nor the course. The course stays in that browser. `COURSES_PER_DAY` sets the daily limit, and `COURSE_MODEL` can name a stronger model.

## Host it

The app runs on any host for Next.js. On Vercel: import the repository, add `ANTHROPIC_API_KEY` under Environment Variables, and deploy.

NVIDIA's free key is for testing and evaluation only, under its [API Trial Terms](https://assets.ngc.nvidia.com/products/api-catalog/legal/NVIDIA%20API%20Trial%20Terms%20of%20Service.pdf). Before you open the app to real students, use Claude, or a paid host for Nemotron through `AI_BASE_URL`, `AI_MODEL` and `AI_API_KEY`. No code changes.

To share a copy with only some people on Vercel, set Deployment Protection to All Deployments. Then open the deployment, choose Share, and pick "Anyone with the link". Set it back to "Only people with access" to turn the link off.

To let in only people who have a code, set `ACCESS_CODE`. The server checks it before any page or AI call, and each browser asks once. A new code signs everyone out. A Vercel copy with a Claude key stays shut until the code is set.

Request limits are counted in each server's memory. They slow misuse but are not exact, so also set a spending limit with the AI host.

## Book reader

The two full chapters open as a book with pages that turn, at `/chapter/10/Mathematics/8` and `/chapter/10/Science/9`. The book shows either the app's own chapter or the official NCERT one. The tutor sits beside it and is told which of our pages are open.

`/api/ncert/<file>` passes on the official PDFs listed in `lib/books`, unchanged and cached. NCERT's [website policy](https://ncert.nic.in/website-policies.php?ln=en) allows free reproduction with credit, so keep the credit line under the book. A notice printed in NCERT's Class 9 maths book says otherwise, and NCERT has not been asked. To stop showing the files, delete that route: students can still open a PDF they downloaded. Do not commit NCERT's files here.

## Share the discussion forum

Until it has a database, the forum keeps each student's posts in their own browser, and the page says so. To share posts between students:

1. In the Vercel project, open Storage, add **Upstash for Redis** and connect it to this project. Vercel adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` by itself.
2. Add `FORUM_MODERATOR_CODE` under Environment Variables, with a long code that only the moderator knows.
3. Redeploy.

Posts stay in each browser until both are set, so a shared forum always has someone who can remove a bad post. Connect the database only to the copy that should use it, because every copy with the same database shows the same posts.

Students have no accounts. Each browser gets a made-up name, and posts with phone numbers, emails, links or social media names are refused. A post that two browsers report is hidden until the moderator opens `/forum/review` and keeps or removes it. Clearing cookies gives a browser a new name, so likes and reports can be repeated by someone determined.

The sample discussions are in `lib/forum/samples.ts`.
