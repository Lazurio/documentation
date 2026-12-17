---
title: "Lesson 2: Finish Getting started"
description: "Connect AI and GitHub and download your Organization, in this order."
stableId: lazurio-doc-guide-course-getting-started
locale: en
summary: "Connect AI and GitHub and download your Organization, in this order."
updatedAt: "2026-12-17"
reviewedAt: "2026-11-01"
reviewOwner: Anna Blazickova
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-direct-sign-in-2026-12-16
  - lazurio-ai-provider-rows-2026-12-17
  - lazurio-onboarding-decision-register
  - lazurio-platform-getting-started
  - lazurio-platform-launchpad-texts
  - lazurio-platform-shell-column-head
  - lazurio-platform-shell-texts
audience:
  - decision-maker
  - builder
  - agent
---

**In this lesson:** what your Environment needs before agents can work for
you, and in which order.

**Getting started** is the first section of the Environment's Settings. It
lists the steps that make the Environment ready for work. It checks each
step against the Environment's own state, not against your browser, so it
shows the same wherever you open it
([`start-view.ts`](https://github.com/Lazurio/LazurioPlatform/blob/8c11468b8f7d90c91ea3a6c618af4b38563c3a56/src/launchpad/start-view.ts)).
While a required step is missing, the header of the left column shows
**Finish setting up**, for example **(1 of 3)**, and leads you there
([`view.ts`](https://github.com/Lazurio/LazurioPlatform/blob/8c11468b8f7d90c91ea3a6c618af4b38563c3a56/src/shell/view.ts)).

The required steps go in this order:

1. **Connect AI.** Check the row for your chosen provider. If it says **Provided by your Organization.**, skip sign-in for that provider. If it offers **Sign in to ChatGPT** or **Sign in to Claude**, [sign in with your account](/en/guide/ai-source/). If the status is unclear, check with your Admin first.
   On an Environment on a server, the sign-in page opens in the browser in the
   right panel. Your computer’s passkeys and password manager do not work there.
2. **GitHub.** **Connect** becomes available once AI is connected. Confirm the
   one-time code on github.com with the GitHub account that has access to your
   Organization.
3. **Download** your Organization. It starts by itself once GitHub is connected
   and downloads the Organization's Modules.

AI comes first so that an agent in Chat can help you with the rest. When a
step stops, it says what to do next. **Solve in Chat** opens a new Chat thread
with a prepared request that is not sent yet. **An Organization Admin prepares it.** means that your Organization Admin has to act, not you.

Below the required steps are optional ones, such as Composio for mail and
calendars, SSH from your own computer and a tour of the app. You can add them
at any time. A Team Environment has its required steps prepared in advance.

## Your task

1. Open Settings → **Getting started**.
2. Complete the required steps until the page says **The Environment is ready.**
3. Under **App tour**, choose **Start the tour** and click through Apps, Chat
   and Automate.

**Done means:** every required step is done, the page says **The Environment
is ready.** and the row **Apps, Chat and Automate** shows **Seen**.
