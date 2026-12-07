# InterviewPrep

**Made by Girish Sabale**

Complete **390-question Data Analytics Interview Preparation Suite** featuring structured markdown Q&As, print-ready PDFs, and an interactive **React + Vite Washi Slide Deck** with animated Japanese Ink & Sumi-e visual explanations.

## Repository Contents

- [`slides-app/`](./slides-app) — Interactive React + Vite Slide Deck covering all **350 technical questions (`Sections 02–10`)**:
  - Topic selector ribbon + Search/Browse modal (`350` slides)
  - Strict 1 Question per Page layout preserving spoken answers, examples, and code snippets
  - Animated Japanese Washi SVG stories on concept slides (`199`) and dark terminal reveals + mini illustrations on code slides (`151`)
- [`sections/`](./sections) — Complete Markdown bank for all **390 questions (`01_HR_Round.md` through `10_R_Programming.md`)**
- [`pdfs/`](./pdfs) — Print-ready PDFs for individual sections and the all-in-one booklet
- [`00_Interview_Prep_Roadmap.md`](./00_Interview_Prep_Roadmap.md) — Study roadmap and section tracker
- [`HR_Interview_Answers.md`](./HR_Interview_Answers.md) & [`HR_Interview_Answers.pdf`](./HR_Interview_Answers.pdf) — Top 20 priority HR round scripts

## Run Slide Deck Locally

```bash
npm install --prefix slides-app
npm run dev --prefix slides-app
```

## Deploy to Vercel

- Works out of the box from repository root (configured in [`vercel.json`](./vercel.json)) or by setting **Root Directory** to `slides-app` in Vercel Project Settings.
