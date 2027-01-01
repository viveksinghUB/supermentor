# RajSchoolSuperMentor

RajSchoolSuperMentor helps CBSE students in classes 9 to 12 understand Science, chapter by chapter.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

A student chooses a class and chapter, then understands a topic or practises a unit test. The tutor answers doubts with NVIDIA Nemotron, using the chapter notes. Without a key it answers from the prepared notes alone.

Progress and results come from the student’s own work in the browser.

## Turn on the AI tutor

1. Get a key at https://build.nvidia.com.
2. Copy `.env.example` to `.env.local` and put the key after `NVIDIA_API_KEY=`.
3. Restart `npm run dev`.

The key is read only on the server, in `lib/ai/model.ts`. Never commit it, and never give it a name that starts with `NEXT_PUBLIC_`.

The AI answers typed doubts, Explain, Summarize and "Why does this happen?". Quiz questions, marks and weak spots come from the written chapters, so they stay checked. If the AI is busy or down, the tutor answers from the chapter notes and says so.

## Host it

The app runs on any host for Next.js. On Vercel: import the repository, add `NVIDIA_API_KEY` under Environment Variables, and deploy.

NVIDIA's free key is for testing and evaluation only, under its [API Trial Terms](https://assets.ngc.nvidia.com/products/api-catalog/legal/NVIDIA%20API%20Trial%20Terms%20of%20Service.pdf). Before you open the app to real students, use a paid host for the same kind of model. Set `AI_BASE_URL`, `AI_MODEL` and `AI_API_KEY`, as `.env.example` shows. No code changes.

To share a test copy on Vercel, set Deployment Protection to All Deployments. Then open the deployment, choose Share, and pick "Anyone with the link". Set it back to "Only people with access" to turn the link off.

Request limits are counted in each server's memory. Also set a spending limit with the AI host.
