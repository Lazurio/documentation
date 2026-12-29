---
title: "App versions: DEV, STAGING and PROD"
description: "Which version to use for everyday work, how to recognise STAGING and DEV, and when you can change real data."
stableId: lazurio-doc-guide-app-versions
locale: en
summary: "Which version to use for everyday work, how to recognise STAGING and DEV, and when you can change real data."
updatedAt: "2026-12-17"
reviewedAt: "2026-12-17"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-decision-0249-app-versions
  - lazurio-decision-0248-frame
  - lazurio-platform-version-frame
  - lazurio-platform-version-toolbar
  - lazurio-platform-version-guide
  - lazurio-platform-apps-tile
  - lazurio-platform-module-page
  - lazurio-platform-module-data-mounts
  - lazurio-platform-preview-data
  - lazurio-module-kit-data-writer
  - lazurio-platform-module-save
audience:
  - builder
  - decision-maker
  - agent
---

**For everyday work, open PROD if it’s available to you.** When you save a
change there, you change real data. **You can change real data in STAGING
and DEV too.** Just trying something out? Before you save, ask the person
who sent you the preview to confirm that you’re using test data.

## How can I tell which version I’m using?

Look for a label at the top of the app. In the Environment browser, it may
also appear next to the address, both in the panel and in a separate window.

- **STAGING** has a solid frame. You can try out changes to the app here.
- **DEV** has a dashed frame. An agent is still working on a change and
  parts of the app may not work.
- **PROD** has no frame. Other versions can also appear without a frame.
  If the app has no PROD version, you won’t see a STAGING frame either.

For example, if you change an order’s due date in a preview, your colleagues
may see the new date too. If you’re unsure where to save a change, go back
to **Apps**. The app’s tile opens PROD if you have access to it. Otherwise,
ask the app’s administrator which version to use.

## What does the question mark next to the version open?

In the Environment browser toolbar, **?** opens this page in a new tab.
In the app itself, you’ll see a short guide first if one is available.
The last step has a **Documentation** link. Without the guide, the question
mark opens this page directly.

## What does the frame colour mean?

A red frame with someone’s name means you’re in that person’s Environment.
A blue frame with a Team Environment’s name means you share it with
colleagues. The colour alone can’t tell you where your changes will be saved.

## If you build the app

PROD is your Organization’s released app. STAGING runs in a specific
Environment from the module’s main branch. If the tile opens PROD and the
Environment’s version is available, you’ll find it in the tile menu. In a
Work Environment, the option is **The version from this Work Environment**.

DEV is a preview of a change in progress. In a Remote Environment, the agent
shows it in the Environment browser. On your computer, the agent opens it
in your local browser. Before testing a change that writes data, check which
data the preview uses.

Learn how apps are built in [Modules](/en/guide/modules/).
