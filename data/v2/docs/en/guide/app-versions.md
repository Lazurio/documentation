---
title: "App versions: DEV, STAGING and PROD"
description: "What the frame labelled DEV or STAGING means, how it differs from your Organization's Application, and which data each version works with."
stableId: lazurio-doc-guide-app-versions
locale: en
summary: "What the frame labelled DEV or STAGING means, how it differs from your Organization's Application, and which data each version works with."
updatedAt: "2026-12-07"
reviewedAt: "2026-12-07"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-decision-0249-app-versions
  - lazurio-decision-0248-frame
  - lazurio-platform-version-frame
audience:
  - builder
  - decision-maker
  - agent
---

**A frame labelled DEV or STAGING tells you that this is not the Application
your Organization uses, but a version of the module from an Environment.** It
is for the people who build the module and their agents, so they can try a
change before everyone else gets it.

## Three versions of one app

- **PROD – your Organization's Application, no frame.** It runs at its own
  address and belongs to the Organization, not to any Environment. People the
  Organization Admin gave access open it with their Lazurio account, without
  an Environment.
- **STAGING – a solid blue frame.** It runs in your Environment. It is the
  module's latest approved state and belongs to the Environment it runs in.
  The module's tile in Apps opens it. Once the module has an Application you
  can use, the tile opens the Application and you find STAGING in the tile's
  menu as “The version from this Work Environment”.
- **DEV – a dashed blue frame.** One agent's change in progress, not approved
  yet. In a Remote Environment it opens only in the Environment browser, which
  you watch through the view your agent sends you. When Lazurio runs on your
  own computer, it opens in that computer's browser.

The question mark in the label opens a short explanation right in Lazurio,
and its last step leads here.

## Which data each version works with

This is the difference that matters most in everyday work.

- **PROD** works with the live data. What you save there, everyone who uses
  the Application sees.
- **STAGING and DEV in an Environment** work today with the module's real
  data, as before. What you change there is a real change. For modules whose
  data changes wait to be published, it takes effect once published.
- **A trial copy of the data is still being built** (December 2026). Once the
  module's Application takes over saving the live data, STAGING in your
  Environment gets its own copy of the data. What you try there does not reach
  the live data and your colleagues do not see it. A change reaches the live
  data only through the Application.

## When you see the frame

- **The STAGING label** only makes sense where two versions can be mixed up.
  It is decided that it appears only for a module whose Application already
  saves the live data, and only over a verified trial copy. A module created
  recently that has no Application yet will not have it. **This change is
  still being built;** until then every module's app opened in an Environment
  shows the STAGING label.
- **The DEV label** always shows when an agent shows you a change in progress.
- **A personal module** has no PROD. It runs only in your Personal
  Environment.

## Red and blue frames by Environment

The frame also tells you whose Environment you have open, even without a
version label:

- **Red** frame with a name: you are looking into another person's
  Environment.
- **Blue** frame with a name: you are looking into a shared Environment, such
  as a Team Environment.
- **No frame:** you are in your own Environment.

Related: [Modules](/en/guide/modules/).
