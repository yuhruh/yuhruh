## Hi, I'm Rita (Yu Ru) Huang 👋 😺

**Backend-focused Full-stack Engineer · Remote, EU hours**

I build backend systems that fail loudly, not silently: APIs, background jobs and integrations that teams can trust in production.

Backend-focused Full-Stack Engineer with professional experience building TypeScript/NestJS APIs, PostgreSQL data models, and cross-platform integrations for production applications.

Experienced in consolidating business logic, improving webhook and background-job reliability, and building maintainable systems with automated testing.

Previously spent 10 years in international process and R&D engineering, bringing strong root-cause analysis, data-driven problem-solving, and cross-functional collaboration.

✅ **Available now** · 📍 **Taiwan** UTC+8 · 🕘 **8 h** EU overlap (08:00–16:00 CET / 09:00–17:00 CEST) · 📄 **B2B**, Taiwan EOR or direct employment · ✈️ **No relocation** or visa needed

🌐 <a href="https://yuhruh.github.io" target="_blank">Portfolio</a> · 📄 <a href="https://yuhruh.github.io/resume.pdf?v=20261226.1" target="_blank">Résumé</a> · 💼 <a href="https://www.linkedin.com/in/yuruhuang/" target="_blank">LinkedIn</a> · ✉️ <a href="mailto:yuhruhgrape@gmail.com">Email</a>

<img src="./contributions.svg" alt="GitHub contributions, last 12 months" width="100%">

## 🧩 What I do

- **APIs and data models:** NestJS and Rails services on PostgreSQL, with business rules enforced in one place on the server.
- **Reliable background work:** idempotent jobs, delivery receipts, and handlers that fail loudly instead of dropping data.
- **End-to-end ownership:** from root cause to tested release on web, iOS and Android, with AI agents for the first draft and my own review on every diff.

## 💼 Now

**Full-Stack Software Engineer**, early-stage US startup (independent contractor, remote), since 2026.07. Production software on web, iOS and Android. TypeScript · NestJS · PostgreSQL · React · React Native.

- **Backend & data model:** NestJS REST endpoints and PostgreSQL schema changes, with business rules kept in one place on the server so API, web and mobile enforce the same logic.
- **Type-safe contracts:** a TypeScript code-generation pipeline that emits Swift and Kotlin from one schema, replacing hand-maintained type definitions across three platforms.
- **Integration reliability:** push-notification, webhook and inbound-email handling that tracks delivery and surfaces failures instead of hiding them.
- **Production debugging:** bugs owned end to end, from root cause to tested builds on web, iOS and Android.

More on my <a href="https://yuhruh.github.io/#experience" target="_blank">portfolio</a>.

## 🚀 Case studies

### 🏠 Household Tracker (2026.10 – present)
Bills pulled in from a utility site and signed e-bill emails, matched to their billing period, and never added twice; one reminder per family member per day, even when the job runs twice; payments that record card discounts, everyday spending on a month calendar beside the bills, a supplies tracker that forecasts run-out dates, confirms each use in place with Undo and says whether a pack will be used up before it expires, and a fuel log that scans a gas station's e-invoice or needs only the amount paid and the odometer, works out km/L and the real price per litre, and imports years of old fill-ups from another app's backup. Usage analytics run on a nightly-built PostgreSQL star schema that stores no IP addresses. In daily use.
Rails 8.1 · PostgreSQL · Solid Queue · Web Push · Gmail API · ~1,230 tests

<a href="https://yuhruh.github.io/projects/household-tracker/" target="_blank">Case study</a> · <a href="https://github.com/yuhruh/HouseHold_Notification" target="_blank">Code</a> · <a href="https://github.com/yuhruh/HouseHold_Notification/tree/main/docs/adr" target="_blank">Design decisions (6 ADRs)</a>

**Try it:** <a href="https://household-tracker.up.railway.app" target="_blank">live app</a>, no sign-up needed. Demo account `demo@example.com` / `JFhKym4aj4Cv` (a sample household with made-up data). Account settings, deletions, invitations, Google and Drive links, utility logins and photo uploads are locked for it; everything else works.

### 🐈 Pet Tracker (2025.12 – present)
For cats and dogs: one household shared by owners, caregivers and viewers on web, PWA and Android, with role-based access, live updates, reminders that fall back across channels, health records AI-read from photos into a 41-value form, a Today page that puts what needs doing first, a monthly price scraper, and favorite foods ranked by a recency-weighted score against the pet's usual for that type of food. In daily use.
Rails 8.1 · PostgreSQL · Hotwire Native (Kotlin) · Firebase · Gemini · Nokogiri · ~900 tests

<a href="https://yuhruh.github.io/projects/pet-tracker/" target="_blank">Case study</a> · <a href="https://github.com/yuhruh/Pet_Feeding_Tracker_v4" target="_blank">Code</a> · <a href="https://github.com/yuhruh/Pet_Feeding_Tracker_v4/blob/main/ARCHITECTURE.md" target="_blank">Architecture</a>

**Try it:** <a href="https://pet-feeding-tracker-v4.up.railway.app" target="_blank">live app</a>, no sign-up needed. Demo account `demo@example.com` / `PetDemo-uuAe2026` (a sample cat with made-up feedings). Profile and sign-in settings, deletions, invitations, share links and Drive backups are locked for it; everything else works.

## 🤝 Collaborative work

### 🧪 ICCLab lab management system · volunteer contributor (2026.11 – present)
The internal web app a university chemistry research lab runs on: chemical and supply inventory, instrument booking, safety sign-offs, cleaning rotas, training and a member guide. Working in the owner's codebase, I tied instrument usage logs to bookings behind a safety-sign-off gate (finishing early frees the rest of the slot), built an admin approval flow for chemical categories (Apps Script backend and PostgreSQL schema, with backend tests), redesigned 13 pages and the header for desktop and phone in one consistent style, which the owner has since carried over to three admin pages, and rebuilt the member guide as topic cards, an orientation board, a graduation roadmap and tutorial cards. I also fixed a crash on phones, made modules retry when a stale cached copy fails to load, and moved the stylesheet onto shared color variables.
Google Apps Script · JavaScript · CSS · PostgreSQL (Supabase) · Vercel · 11 pull requests, then ~45 direct commits

<a href="https://yuhruh.github.io/#projects" target="_blank">Two-minute before/after video on my portfolio</a> (demo data; the code is private)

## ✍️ Writing

- <a href="https://yuhruh.github.io/notes/dont-return-success-after-dropping-data/" target="_blank">Why a webhook handler shouldn't return success after silently dropping data</a>: a `2xx` is a promise; give every incoming message a recorded outcome, and refuse what should come back.
- <a href="https://yuhruh.github.io/notes/one-reminder-a-day/" target="_blank">One reminder a day, even when the job runs twice</a>: unique indexes as locks, and push that only counts as delivered when the phone confirms it.
- <a href="https://yuhruh.github.io/notes/time-zones-web-and-mobile/" target="_blank">What I learned debugging time-zone issues across web and mobile</a>: six bugs from Pet Tracker, from 9am reminders arriving at 5pm to an hour lost to daylight saving time.

## 🌱 Open Source

**Merged**
- <a href="https://github.com/dreamshiftdev/dreamshift/pull/3044" target="_blank">dreamshift #3044</a>: the Mac update check greps the quarantine flags without a pipe, so under `pipefail` a SIGPIPE can no longer hide a quarantine flag left inside the app.
- <a href="https://github.com/dreamshiftdev/dreamshift/pull/2047" target="_blank">dreamshift #2047</a>: CI shellchecks every shell script, found with git instead of a fixed list, including the server scripts that run as root, kit hooks and git hooks; a syntax error in any file now fails the step.
- <a href="https://github.com/svenfuchs/rails-i18n/pull/1171" target="_blank">svenfuchs/rails-i18n #1171</a>: missing zh-TW keys and translations.
- <a href="https://github.com/serpapi/serpapi-ruby/pull/48" target="_blank">serpapi/serpapi-ruby #48</a>: corrected the README's async section, since `search_archive` does not block.
- <a href="https://github.com/abhigyanpatwari/GitNexus/pull/4147" target="_blank">GitNexus #4147</a>: replace scattered `console.log` calls with a dev-only debug logger.

**In review**
- <a href="https://github.com/abhigyanpatwari/GitNexus/pull/4152" target="_blank">GitNexus #4152</a>: restore web chat history across page reloads and repository switches; CI passed, waiting for the maintainer's review.
- <a href="https://github.com/serpapi/serpapi-cpp/pull/8" target="_blank">serpapi-cpp #8</a>: README install steps and supported C++ versions, plus a CI fix so tests that call the live API skip on fork PRs instead of failing without a key; the maintainer confirmed the changes.
- <a href="https://github.com/serpapi/serpapi-cpp/pull/13" target="_blank">serpapi-cpp #13</a>: follow-up the maintainer asked for in #8, rewriting the README's Docker section around the rake tasks CI runs.
- <a href="https://github.com/serpapi/serpapi-javascript/pull/61" target="_blank">serpapi-javascript #61</a>: remove leftovers of the removed engine types from the docs.

## 🛠️ Skill Set

| Category | Skills |
| --- | --- |
| **Backend** | ![NestJS](https://img.shields.io/badge/NestJS-E0234E?logo=nestjs&logoColor=fff&style=flat) ![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=fff&style=flat) ![Ruby on Rails](https://img.shields.io/badge/Ruby%20on%20Rails%208-CC0000?logo=rubyonrails&logoColor=fff&style=flat) ![Solid Queue](https://img.shields.io/badge/Solid%20Queue-555?style=flat) ![REST](https://img.shields.io/badge/REST%20APIs-555?style=flat) ![OAuth](https://img.shields.io/badge/OAuth-EB5424?logo=auth0&logoColor=fff&style=flat) ![Google APIs](https://img.shields.io/badge/Gmail%20%2F%20Drive%20APIs-4285F4?logo=google&logoColor=fff&style=flat) ![Nokogiri](https://img.shields.io/badge/Nokogiri-555?style=flat) |
| **Languages** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=flat) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000&style=flat) ![Ruby](https://img.shields.io/badge/Ruby-CC342D?logo=ruby&logoColor=fff&style=flat) ![SQL](https://img.shields.io/badge/SQL-336791?logo=postgresql&logoColor=fff&style=flat) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=fff&style=flat) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=fff&style=flat) |
| **Data, Infra & Quality** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=fff&style=flat) ![Railway](https://img.shields.io/badge/Railway-131313?logo=railway&logoColor=fff&style=flat) ![Render](https://img.shields.io/badge/Render-46E3B7?logo=render&logoColor=000&style=flat) ![Heroku](https://img.shields.io/badge/Heroku-430098?logo=heroku&logoColor=fff&style=flat) ![Sentry](https://img.shields.io/badge/Sentry-362D59?logo=sentry&logoColor=fff&style=flat) ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=fff&style=flat) ![Minitest](https://img.shields.io/badge/Minitest-CC342D?style=flat) ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=fff&style=flat) ![Brakeman](https://img.shields.io/badge/Brakeman-555?style=flat) ![RuboCop](https://img.shields.io/badge/RuboCop-000?logo=rubocop&logoColor=fff&style=flat) ![Firebase Cloud Messaging](https://img.shields.io/badge/Firebase%20Cloud%20Messaging-DD2C00?logo=firebase&logoColor=fff&style=flat) |
| **Frontend & Mobile** | ![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000&style=flat) ![React Native](https://img.shields.io/badge/React%20Native-20232A?logo=react&logoColor=61DAFB&style=flat) ![Hotwire](https://img.shields.io/badge/Hotwire-FFE801?logo=hotwire&logoColor=000&style=flat) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=fff&style=flat) ![PWA](https://img.shields.io/badge/PWA%20%2F%20Web%20Push-5A0FC8?logo=pwa&logoColor=fff&style=flat) ![ECharts](https://img.shields.io/badge/Apache%20ECharts-AA344D?logo=apacheecharts&logoColor=fff&style=flat) |
| **AI** | ![Gemini](https://img.shields.io/badge/Gemini%20vision%20API-8E75B2?logo=googlegemini&logoColor=fff&style=flat) ![Claude Code](https://img.shields.io/badge/Claude%20Code-D97757?logo=claude&logoColor=fff&style=flat) |

## 🧭 Before software

- **Software Engineering Training & Independent Product Development (2023.05 – 2026.06):** completed Launch School's mastery-based software engineering program (2019.04 – 2025.11, part-time while working, full-time from 2023.05) and built Household Tracker and Pet Tracker.
- **Isola Group, Global Process Engineer (2018–2023):** led international product development across Taiwan, Germany and the U.S., coordinating R&D, production and customer teams across time zones; traced production defects and process bottlenecks to their root causes and made the fixes last.
- **Nan Ya Plastics, R&D → QA → Technical Support Engineer (2013–2017):** copper-foil quality project with an NT$3.0M/month revenue increase; a new measurement method that cut deviation 60%; 10 patent specifications across Asia-Pacific.
- **Education:** M.S. Chemistry, National Taiwan University · B.S. Chemistry, National Tsing Hua University

## 😎 About me

📍 **Location:** Taiwan (UTC+8) · Fully remote; open to occasional European office visits<br>
🤝 **Engagement:** Full-time, long-term: international B2B contract, Taiwan-supported EOR or your existing Taiwan entity · No relocation or visa sponsorship required<br>
🎯 **Focus:** Backend or full-stack · TypeScript, NestJS, Ruby on Rails, PostgreSQL<br>
🧭 **Background:** Building and running my own production apps since 2023 · Software engineer at a US startup since Jul 2026 · 10 years in process and R&D engineering before that<br>
🗣️ **Languages:** Mandarin (native) · English (professional working) · Japanese (basic)<br>
🏭 **Best fit:** B2B SaaS, developer tools, manufacturing, climate & materials, health and pet care · Teams of ~5–50 · Not considering gambling or crypto

In my downtime, I love researching cat 😼 behavior, doing core exercises 💪, and practicing yoga.
