# DevEvents Web

A small React, TypeScript, and Vite event catalogue for the JetBrains IDEs 2026.3 webinar. The sample events use December 1, 2026 as the reference date, so the before and after results are repeatable.

## Run locally

Use Node.js 20.11.1 or newer and npm.

```sh
npm ci
npm run dev
```

Open [the local catalogue](http://127.0.0.1:5173). Run `npm test` for the filter tests or `npm run build` for the TypeScript check and production bundle.

## Webinar walkthrough

Before going live, open this checkout and its sibling `devevents-admin` in IntelliJ IDEA 2026.3 so both appear in Home. Install Chrome DevTools Connect, have Chrome available, and confirm that your selected Air agent can load the bundled `chrome-devtools-cli` skill and open the local URL. The catalogue and browser workflow need no separate service account. Air agent access depends on the provider you choose. [Chrome DevTools Connect setup](https://blog.jetbrains.com/webstorm/2026/08/chrome-connect-webstorm/) · [Air quickstart](https://www.jetbrains.com/help/idea/air-quickstart-guide.html)

Run the public catalogue on [port 5173](http://127.0.0.1:5173) and the [organizer dashboard](../devevents-admin/README.md) on [port 5175](http://127.0.0.1:5175) in separate terminals. To replay after integrating changes, start each repository on a fresh branch from its `webinar-baseline` tag before creating the next worktree.

> We maintain the public website and an internal organizer dashboard. While one agent improves the event creation form, I’ll investigate a bug on the public website.

| Time | Show |
| --- | --- |
| 0–3 min | Introduce the public catalogue and organizer dashboard. In IDE Home, start a **Local** Air session in `devevents-admin` using the organizer prompt below. |
| 3–5 min | Switch to the public catalogue while the organizer session runs. Show the four results under **All**, then click **Frontend** to show the empty result. |
| 5–8 min | Create a worktree from the web project. Show the isolated branch and the option to copy local project setup. |
| 8–15 min | Start the web session with the Chrome prompt below. Show the agent reproducing the issue, changing the code, and checking Chrome again. |
| 15–19 min | Review the diff and the new test. Commit on the worktree branch and cherry-pick the commit onto the baseline branch. Reload port 5173. |
| 19–22 min | Return to the organizer session, review the diff, and try typing or pasting a title longer than 120 characters. Save a draft and check that the counter resets. |
| 22–25 min | Leave time for questions or run the worktree verification prompt. |

### Worktree setup

From Home, use the web project's **Version Control → New Worktree**, or use **Git → New Worktree** from the open project. Choose a new branch such as `demo/frontend-filter`. Under **Copy local project setup**, enable copying files listed in `.worktreeinclude`. The included pattern carries the local `.npmrc` into the worktree. The supplied local preference can be recreated with `printf 'prefer-offline=true\n' > .npmrc` in a fresh clone if the file is absent.

Open the new worktree from its reported path. In its terminal, run `npm ci` and `npm run dev -- --port 5174`. Start a **Local** Air session targeting that worktree. You can also demonstrate Air's **New Local Worktree** run mode from the original web project. With that workflow, have the agent install dependencies and start the server directly in the generated checkout. [IntelliJ IDEA worktrees](https://www.jetbrains.com/help/idea/use-git-worktrees.html) · [Air worktree sessions](https://www.jetbrains.com/help/air/air-in-ides-start-a-session.html#start-a-session-in-a-new-worktree)

### Prompt for the organizer session

> In `devevents-admin`, add a live character counter beside the Event title field in the creation form. Show `0 / 120` when the field is empty. Limit the title to 120 characters for typing and pasting. Associate the counter with the field for screen readers. Keep the existing draft save flow and make sure saving resets the title and counter. Run `npm run build` and leave the changes ready for review.

### Prompt for the web worktree session

> Work in this Git worktree. Use the Chrome DevTools Connect `chrome-devtools-cli` skill to open http://127.0.0.1:5174, click Frontend, and report the result count you see. If the server isn't running, run `npm ci` and start it here with `npm run dev -- --port 5174`. Then inspect the code, make the smallest fix, and add a focused regression test. In Chrome, confirm Frontend shows two upcoming events and three with Show past events enabled. Run the tests and leave the diff ready for me to review and commit.

### Follow-up verification prompt

> Using Chrome DevTools Connect on http://127.0.0.1:5174, confirm that Backend shows two upcoming events and that searching for React under All shows one. Then open http://127.0.0.1:5173 and report its Frontend count so we can compare the two checkouts. Leave the code as-is.

| Browser action | Baseline | Fixed |
| --- | ---: | ---: |
| All, upcoming only | 4 | 4 |
| Frontend, upcoming only | 0 | 2 |
| Backend, upcoming only | 2 | 2 |
| All, including past | 6 | 6 |
| Frontend, including past | 0 | 3 |
| Search “React” under All | 1 | 1 |
