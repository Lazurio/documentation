---
title: "Lesson 8: Review and Publication"
description: "Check what an agent saved, ask for changes and decide who publishes it."
stableId: lazurio-doc-guide-course-review
locale: en
summary: "Check what an agent saved, ask for changes and decide who publishes it."
updatedAt: "2026-12-29"
reviewedAt: "2026-11-01"
reviewOwner: Anna Blazickova
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-github-identity
  - lazurio-platform-folder-manual
  - lazurio-platform-folder-agent-rules
  - lazurio-onboarding-decision-register
  - github-reviewing-pull-requests
  - github-protected-branches
  - lazurio-platform-message-approval-f14
  - lazurio-environment-0266
audience:
  - decision-maker
  - builder
  - agent
---

**In this lesson:** how to check what an agent saved and how Publication
works.

Open the link from the handoff in your own browser. If the page does not
open, check that your GitHub account has access to the repository. The
agent may have opened the pull request under a different account.

A pull request has a description and, in the tab **Files changed**, the
exact change. Read the change itself, not only the agent's summary, and
check that:

- it is in the right place and says what you meant;
- every fact has a source and nothing is invented: polished text with
  nothing behind it goes back to the agent;
- it contains no private data and nothing from another Organization;
- a new colleague would understand it.

If something is wrong, say so in the same Chat thread, concretely: "Remove
the deadline; the source does not confirm it." The agent adds the fix to the
same pull request or issue. You and your colleagues can also comment on
GitHub.

## Publication

**Publication** is the step that makes work hard to take back or visible to
others: merging a pull request, sending an email or a message, submitting a
form, a payment. Until then the work is a draft that can still change or be
discarded. You can allow Publication by choosing **Publish in your name**
in the agent's closing question or by writing "publish". You can also give
permission in advance for a task or a whole thread. Your latest instruction
applies.

**Advance permission does not cover messages to people.** As of 29 December
2026, the agent shows you the recipient and exact wording by default
and waits for your approval before sending the message. Agents follow
this rule, but Lazurio does not automatically block unapproved messages.

A merge requires permission for the account that will perform it and
compliance with the branch rules. You cannot approve your own change.
If you cannot merge or want another review, choose **Ask another
Kolega**: the agent requests that colleague's review, assigns the pull
request to them and mentions them on GitHub. In a Team Environment the
agent asks instead whom it should hand the change to.

When you allow Publication, the agent's instructions require it to merge the
exact latest version of the pull request, and GitHub refuses that merge if
another change has arrived in the meantime. So check the latest version
before you allow it. The rule that agents publish only with your consent
lives in their instructions; GitHub enforces merge rules such as required
reviews only on protected branches.

## Your task

1. Read the change from lesson 7 in **Files changed**, or read the issue.
2. Ask for at least one concrete improvement and check that it appears in
   the same pull request or issue.
3. For a pull request, answer the closing question. If you are not sure
   that the decision is yours, choose **Ask another Kolega**. For an issue,
   check that it names who can make the change.

**Done means:** you have read the change itself, your feedback is in it, and
you have answered the closing question or know who decides on the issue.
Your first task is saved and reviewed.
