# Dayloop + Week at a Glance

Two personal apps that run entirely in the browser: no account, no server.

| App | What it's for | Open it |
| --- | --- | --- |
| **Dayloop** | Habits, streaks and a year wall | https://mattiamangia2.github.io/habit_tracker/ |
| **Week at a Glance** | One board for the whole week: to-dos, plans, dinners, sorted screenshots | https://mattiamangia2.github.io/habit_tracker/week/ |

Switch between them with the **My week** button in Dayloop's top bar and the **✓ Habits** button next to the gear in Week at a Glance.

![Dayloop, Today view](docs/screenshots/dayloop-today.png)

---

## Dayloop

A habit tracker with streaks, points and a wall of the whole year.

- **Today**: a coloured card per habit due that day. Tap the check to mark it done, or use +/− for count and minutes habits. The week strip lets you go back and fill in past days. The sidebar has today's ring, your perfect-day streak, your level and points, and the next milestone. Habits not scheduled today are listed underneath.
- **Habits**: every habit with its schedule, the last 30 days, completion rate and current streak. Click a row to edit it, drag the handle to reorder. The form on the right adds new habits (yes/no, count or minutes; time of day; icon; colour; days).
- **Year**: a 12 × 31 wall of the year. Filter by habit, click any day to correct it, or replay the year. It also shows streaks, completion, month-by-month bars and milestones.
- **Insights**: done-vs-due for the last 4 weeks, 12 weeks or year, compared with the period before. Shows week-by-week and weekday charts, a per-habit breakdown (click one to focus on it) and plain-language findings.

| Habits | Year |
| --- | --- |
| ![Habits view](docs/screenshots/dayloop-habits.png) | ![Year view](docs/screenshots/dayloop-year.png) |

![Insights view](docs/screenshots/dayloop-insights.png)

Keyboard: `1`–`4` switch views. On Today, the arrow keys move between cards, `Enter` checks one off, and `[` / `]` change the day.

Points: 10 per check-in, plus 25 for each perfect day (every due habit done). Every 1,000 points is a level.

---

## Week at a Glance

*Your week at a glance. It's handled.* One pastel board for everything that isn't a habit.

![Week at a Glance board](docs/screenshots/week-board.png)

- **Day strip**: Mon–Sun with a short label per day (CEO day, Co-op, Reset…). Today is orange, past days fade.
- **Tonight's one thing**: one big task to tick off.
- **On this board**: how many open to-dos and unsorted screenshots the board is holding, so your head doesn't have to.
- **Checklists**: The business, Needs a reply, School on Monday, or anything else. Each line can have a detail ("Lesson 14") and a tag ("Big kid", "Tue").
- **Movement**: seven circles (tap to cycle nothing → planned → done) plus a few sessions.
- **Day plans**: dinners, content, anything by day, with an emoji or a saved screenshot as the picture. An empty slot shows a "+".
- **Screenshots**: add images, then **Sort** them one at a time into Recipe, Keep or Let go (keys `R`, `K`, `L`). Recipes can be used as pictures in the dinner plan.

<p align="center"><img src="docs/screenshots/week-sort.png" alt="Sorting screenshots into Recipe, Keep or Let go" width="520"></p>

Click any text to edit it. The `⋯` on a card changes its colour or moves it; **+ Add a card** adds more.

**How the week turns over.** The strip always shows the calendar week, Monday to Sunday, with today in orange. On Monday it moves to the new dates by itself, and a banner asks whether to start fresh:

- **Start new week** clears the day labels and day plans, removes finished to-dos, resets the movement circles and unticks tonight's one thing. Open to-dos carry over.
- **Keep as is** leaves everything as it was.

You can do the same any time from the gear → **Start a new week**, with an option to keep the day plans and labels.

---

## On your phone

<p align="center">
  <img src="docs/screenshots/dayloop-phone.png" alt="Dayloop on a phone" width="300">
  &nbsp;&nbsp;
  <img src="docs/screenshots/week-phone.png" alt="Week at a Glance on a phone" width="300">
</p>

Both apps can be installed and work offline:

- **Android:** open the link in Chrome, tap ⋮ → **Add to Home screen** → **Install**. Do it once for each app. They then open full-screen like normal apps.
- **Desktop:** open the link in Chrome or Edge and click the install icon at the right of the address bar.

The site updates automatically every time `main` changes. An installed app picks up the new version the next time you open it.

## Your data

On first launch each app shows sample data so you can explore. Open **Settings** (gear icon) and choose **Clear sample, start fresh** to begin with your own.

Data is saved in your browser's `localStorage`. Each app keeps its own data, and your computer and your phone each keep their **own separate copy**: they do not sync. Pick one device as your main one, or move your data across with **Export backup** on one device and **Import backup** on the other (Settings → gear icon). Export a backup now and then either way.

Week at a Glance shrinks screenshots before saving them, but browser storage is limited (about 5 MB), so let go of old ones now and then.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173 (Dayloop) and http://localhost:5173/week/ (Week at a Glance)
npm run build    # static site for both apps in dist/
```

Project layout:

- `src/`: Dayloop
- `week/`: Week at a Glance (`week/index.html` and `week/src/`)
- `prompts/`: a public page with five Claude prompts, at `/prompts/` (link to one with `#2027`, `#year`, `#sunday`, `#why` or `#reset`)
- `public/`: icons, manifests and offline workers (`public/week/` for the second app)
- `docs/screenshots/`: the images in this README

### Publishing (one-time setup, already done)

The **Deploy to GitHub Pages** workflow builds both apps and publishes them on every push to `main`. It needed one setting, already in place: repo **Settings** → **Pages** → **Source**: **GitHub Actions**.
