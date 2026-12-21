---
title: "Lesson 9: When something does not work"
description: "Where to turn when something stops, how to describe a problem and what never to send."
stableId: lazurio-doc-guide-course-when-stuck
locale: en
summary: "Where to turn when something stops, how to describe a problem and what never to send."
updatedAt: "2026-12-20"
reviewedAt: "2026-11-01"
reviewOwner: Anna Blazickova
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-desktop-access
  - lazurio-desktop-sign-in
  - lazurio-platform-launchpad-texts-pairing
  - lazurio-github-identity
  - lazurio-recovery-report
  - lazurio-service-entry
  - lazurio-platform-launchpad-texts
  - lazurio-platform-folder-manual
  - lazurio-onboarding-decision-register
audience:
  - decision-maker
  - builder
  - agent
---

**In this lesson:** where to turn when something stops, and how to describe
a problem so that someone can help.

| What happens | What to do |
| --- | --- |
| Lazurio App cannot reach your Environment | Check the account in the app. If the network sign-in opened in your browser, finish it there. Ask your Admin to check [approval for Lazurio App](/en/guide/device-approval/) and your access to the Environment. |
| The address does not open in your own browser | Check [Tailscale and the selected network](/en/guide/tailscale/) on that device, even if Lazurio App works. If the page opens but denies access, check your account and ask your Admin about your permission to enter. |
| ChatGPT pairing fails on your phone | Open the Environment in [your phone’s browser](/en/guide/phone-and-computer/#phone). Restarting Codex ends running Codex chats. |
| You lose a device | [Tell your Admin immediately](/en/guide/device-approval/#when-you-lose-a-device). If you paired the phone with ChatGPT, remove that pairing too. |
| A step in Getting started stops | Read what the step says. Once AI is connected, **Solve in Chat** opens a new thread with a prepared request; read it and send it. If the step says that an Organization Admin prepares it, contact your Organization Admin. |
| The app of a Module does not open | Its overview in Apps says why. Ask an agent in Chat to look at it. |
| An agent seems stuck | First look for a question it is waiting for you to answer. Then ask it what it has verified, what it is waiting for and what is missing. |
| Lazurio itself reports a fault | Open Settings → **Recovery**. If a check fails, you can get a prompt for a repair agent. Review any proposed report before sharing it. |

If the agent can safely report the problem and has permission to do so,
it records a GitHub issue and gives you the link. If it cannot submit the
report, ask for a description you can share with your
[Organization Admin](/en/guide/ask-the-admin/).

Describe a problem in three parts: what you wanted to do, what happened and
what you see, with a screenshot if it helps. Remove passwords, tokens, codes
and other people's data from it first, and never send them in a chat. Do not
keep clicking when you do not know what is happening.

## After a service visit

Confirm with your Organization Admin what changed and whether the work is
finished. Check the result of the original task without sending or publishing anything.
In a Work Environment, check the connected account in
[Settings → Tools](/en/environment-app-connections/). In a Team Environment,
leave shared accounts connected and do not add your own GitHub account.
If you see an unfamiliar account or an unexpected sign-in request, stop
and check with your Admin.

## Your task

1. Open Settings → **Recovery** and read whether Lazurio in this Environment
   is healthy. Do not start anything.
2. In the thread of your first task, send:

   ```text
   Summarize what you have verified, what you are waiting for and what is missing.
   ```

**Done means:** you know where to turn in each situation in the table, and
you have a status summary of your first task.

This is the end of the course. Continue with the links in
[After the course](/en/guide/course/#after-the-course).
