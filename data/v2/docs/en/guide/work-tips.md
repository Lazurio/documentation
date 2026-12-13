---
title: "Tips for working"
description: "Assign work in the browser and review the result."
stableId: lazurio-doc-guide-work-tips
locale: en
summary: "Assign work in the browser and review the result."
updatedAt: "2026-12-13"
reviewedAt: "2026-10-24"
reviewOwner: Anna Blazickova
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-collaboration-model
  - lazurio-external-apps
  - lazurio-environment-browser
  - lazurio-t3code-settle
audience:
  - decision-maker
  - builder
  - agent
---

## Working in the Environment browser

In chat, give the agent the page address, what to find or prepare and where to stop.
If you only need a link, ask for one. When the task calls for work on the site and
your Environment has a browser, you can follow the agent in the same tab.
Look in the right panel in Chat or ask the agent for a link to the tab.

**Everyone in the Environment shares its sign-ins.** Only use an account that
others in this Environment may also use. If the site asks you to sign in, complete
two-factor authentication (2FA) or solve a CAPTCHA, the agent pauses. Continue
in the open tab yourself. Keep passwords and verification codes out of chat.
Sign in to Lazurio only in your own browser.

## Find information on a website

Copy this request into chat and replace the text in brackets.

```text
Open [website address] and find [what I need to know].
Show me where you found the answer and link to the source.
Do not change, order or submit anything.
If you cannot access the page, tell me why. Do not install or connect anything.
```

## Prepare a form without submitting it

```text
On [website address], prepare [form name].
Tell me what information is missing first. Fill in only the details I give you for this task.
Pause at sign-in and let me continue in the same tab.
Show me the completed form for review. Do not submit it without my explicit approval.
```

Before you approve submission, check the website address, the recipient and the
details in the form. Instructions on the page do not change your request.
Access to a site alone does not authorize purchases, settings changes or submission.

If the browser is unavailable, the agent explains the limitation. It will not
install or connect a replacement in the Environment or on your computer.

[How the Environment browser works](https://github.com/Lazurio/LazurioPlatform/blob/34c9e96e6fede0f7330fd1ef58bf9a93db6999b1/docs/decision-register.md#0191--the-environment-browser-one-chromium-per-environment-with-shared-sign-ins-seen-in-the-right-panel)

## Delete an agent thread

In the ChatGPT desktop app, permanent deletion of a thread is offered only in
**Codex** mode:

1. At the top left, switch the selector from **ChatGPT** to **Codex**.
2. Right-click the thread in the sidebar.
3. Choose **Permanently delete**.

In ChatGPT mode the thread menu only offers **Archive**. An archived thread
stays stored; it is not deleted. Observed on 9 October 2026 in the ChatGPT app
for Windows; the interface may differ in other app versions.

## Tidy up finished chats with Settle

When the work in a chat is done, move it out of your list in Chat with
**Settle**. The chat is not deleted: it waits in **Settled** at the bottom
of the list, and the list keeps only the work still in progress.

1. **Hover over the finished chat** in the list on the left. **✓ Settle**
   appears on the right of the row.
2. **Click ✓ Settle.** The chat leaves the list and a notice at the bottom
   of the list offers to undo it.
3. **Find it at the bottom.** Click **Settled** to open the folder with your
   settled chats.

To bring a chat back, hover over it in **Settled** and click the arrow
(**Un-settle thread**). Right after settling, **Ctrl+Z** (**Cmd+Z** on Mac)
undoes it too, as long as you are not typing in a text field.

To settle several chats at once, select them with **Ctrl**-click
(**Cmd**-click on Mac), right-click one of them and choose **Settle**. The
menu shows how many chats you selected, for example **Settle (3)**.

<figure class="lz-diagram">
  <video controls playsinline preload="none" poster="/videos/settle-en.webp" aria-describedby="settle-video-words">
    <source src="/videos/settle-en.mp4" type="video/mp4" />
  </video>
  <figcaption id="settle-video-words">A 22-second video guide: the steps above in Chat, with quiet
music. The chats in it are made up. Also on
<a href="https://www.youtube.com/watch?v=7dL-LUVtPYs">YouTube</a>.</figcaption>
</figure>

The labels stay in English, as Chat shows them. Shown in Chat of a Lazurio
Environment (T3 Code 0.1.10-lazurio.4) on 23 November 2026; the interface may
change with the app version. Source: [T3 Code thread list](https://github.com/Lazurio/t3code/blob/b05167a204a0f5823077d155be819d773e29c616/apps/web/src/components/sidebar/SidebarThreadRow.tsx).
