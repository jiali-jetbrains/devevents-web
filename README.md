# DevEvents

A public developer event catalogue built with React, TypeScript, Vite, and plain CSS. Six local fixtures use November 25, 2026 as the reference date. No external services are needed.

## Run locally

Use Node.js 20.11.1 or newer and npm.

```sh
npm ci
npm run dev
```

Open [the local catalogue](http://127.0.0.1:5173). To select another port without falling back if it is occupied, run `npm run dev -- --port 5174 --strictPort`.

The header reads `VITE_DEMO_LABEL` from `.env`. To change the label for your checkout, set `VITE_DEMO_LABEL="Webinar rehearsal"` in `.env.local` and restart Vite.

Run `npm run build` for the TypeScript check and production bundle. Run `npm test` once for the pure filtering tests. Vitest uses jsdom and React Testing Library cleanup. React Testing Library and user-event are available for the interaction tests added during the webinar.

## Webinar walkthrough

Open this checkout and its sibling `devevents-admin` in IntelliJ IDEA 2026.3 so both appear in Home. Install Chrome DevTools Connect and confirm that your Air agent can load the bundled `chrome-devtools-cli` skill and open the local URL. Air agent access depends on the provider you choose. [Chrome DevTools Connect setup](https://blog.jetbrains.com/webstorm/2026/08/chrome-connect-webstorm/) · [Air quickstart](https://www.jetbrains.com/help/idea/air-quickstart-guide.html)

Run the public catalogue on [port 5173](http://127.0.0.1:5173) and the [organizer dashboard](../devevents-admin/README.md) on [port 5175](http://127.0.0.1:5175) in separate terminals.

> We maintain the public website and an internal organizer dashboard. While one agent improves the event creation form, I’ll check how the catalogue filters work and add interaction coverage.

| Time | Show |
| --- | --- |
| 0–3 min | Introduce both apps. In IDE Home, start a **Local** Air session in `devevents-admin` using the organizer prompt below. |
| 3–5 min | Switch to the public catalogue while the organizer session runs. Show four upcoming events under **All**, then two under **Frontend**. |
| 5–8 min | Create a worktree from the web project. Show the isolated branch and how the custom environment label carries over. |
| 8–15 min | Start the web session with the Chrome prompt below. Observe the agent checking the filters in Chrome and adding interaction coverage. |
| 15–19 min | Review the worktree diff and run the new tests. |
| 19–22 min | Return to the organizer session, review the diff, and try typing or pasting a title longer than 120 characters. Save a draft and check that the counter resets. |
| 22–25 min | Leave time for questions or run another browser check. |

### Worktree setup

From Home, use the web project's **Version Control → New Worktree**, or use **Git → New Worktree** from the open project. Choose a new branch such as `demo/filter-coverage`. Under **Copy local project setup**, enable copying files listed in `.worktreeinclude` to carry over `.env.local` and `.npmrc` when present.

Choose a starting revision that contains the current catalogue. When rehearsing with pending changes, copy the changed and new project files into the worktree before starting its server. In the worktree, run `npm ci` and `npm run dev -- --port 5174 --strictPort`. Start a **Local** Air session targeting that checkout. [IntelliJ IDEA worktrees](https://www.jetbrains.com/help/idea/use-git-worktrees.html) · [Air worktree sessions](https://www.jetbrains.com/help/air/air-in-ides-start-a-session.html#start-a-session-in-a-new-worktree)

### Prompt for the organizer session

> In `devevents-admin`, add a live character counter beside the Event title field in the creation form. Show `0 / 120` when the field is empty. Limit the title to 120 characters for typing and pasting. Associate the counter with the field for screen readers. Keep the existing draft save flow and make sure saving resets the title and counter. Run `npm run build` and leave the changes ready for review.

### Prompt for the web worktree session

> In this worktree, use the Chrome DevTools Connect `chrome-devtools-cli` skill to open http://127.0.0.1:5174. Start the dev server here if needed. Verify that All shows four upcoming events and Frontend shows two. While Frontend is selected, search for `testing` and toggle Show past events. Confirm that Frontend Testing Fundamentals appears only when past events are included. Add an interaction test for that flow with React Testing Library and user-event, using accessible roles and labels. Run `npm test` and leave the changes ready for review.

## Ticket

[DEV-28: Test Kite](https://youtrack.jetbrains.com/issue/DEV-28)
