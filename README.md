# FitLog — Workout Library

Plan a gym session from twelve exercises, save ideas for later and check off completed lifts. This is a Next.js App Router implementation of [Programming Hero B14 A6](https://github.com/ProgrammingHero1/B14-A6-Fit-Log).

## Start on Ubuntu

Extract the entire ZIP. In the extracted fit-log folder, open a terminal. Use Node.js 22.12+ or 24, npm and Git.

```bash
npm ci
npm run dev
```

Visit http://localhost:3000. For a production check, stop the development server, run `npm run build` and then `npm start`. No environment variables or API keys are required.

## Publish with history

1. Keep the hidden .git directory. Run `git log --oneline` to inspect the included Codex-authored commits. Uploading files through GitHub's web uploader loses this history.
2. Sign in to GitHub for Git on your computer. If you use GitHub CLI, run `gh auth login` and `gh auth setup-git`. Create an **empty** repository at https://github.com/new without a README, license or .gitignore.
3. Replace USERNAME and the repository name as needed, then run the command below. It pushes the current main branch without force.

```bash
bash publish.sh https://github.com/USERNAME/B14-A6-Fit-Log.git
```

4. Visit https://vercel.com/new and import the repository. Select Next.js and keep the root directory and build settings at their defaults. Click Deploy. This project uses server rendering and needs a Next.js host.
5. Check the production URL on mobile and desktop using the checklist below. Submit the production URL and the GitHub repository URL.

## Features

- Browse workout images, muscle groups, equipment and stats in a responsive grid.
- Search names or muscle groups and sort by shortest duration, highest calories or highest rating.
- Open dynamic details for seven specs and step-by-step instructions.
- Maintain independent plan and saved lists with duplicate prevention and live counters.
- Track exercise count, total minutes and calories for the plan, independent of filters.
- Complete, undo or remove lifts with toast feedback. Completed lifts count toward the five slots until removed.
- Restore both lists and completion status on refresh in the same browser. There is no automatic midnight reset or account sync.

## Architecture and sources

Next.js, React, JavaScript, Tailwind CSS, Lucide, Sonner and locally bundled Oswald and Inter fonts. Server pages fetch data through lib/api.js. Client components use Context, hooks and localStorage for interactions. The plan stores IDs under fitlog-v1.

The assignment supplies the banner, logo and workout data. Server requests use https://api.abcz.workers.dev/api/fitlog and https://api.api-store.workers.dev/api/fitlog with /:id for details. The first valid response wins. A bundled snapshot keeps the pages usable if both requests fail or time out. Original workout image URLs are recorded in lib/workouts.json, with corresponding images cached in public. Illustrations and exercise descriptions come from the assignment dataset.

## Deployment checks

- Reload /, /workout/1 and /my-plan directly. Check images and console errors.
- Search Chest, change sort order and open a result. Try an unknown path for the custom 404.
- Add and save the same workout. Refresh and check both counts.
- Complete a lift, undo it and remove it. Check totals and confirm the saved copy remains.
- Add five different lifts and check that adding a sixth is disabled.
- Repeat on mobile and check the navigation, filters and action buttons.
