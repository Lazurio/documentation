---
title: "Open Lazurio on your phone or computer"
description: "Open your Environment in a phone browser, install Lazurio App on a computer, check where your task runs or see when you can pair Codex with ChatGPT."
stableId: lazurio-doc-guide-phone-and-computer
locale: en
summary: "Open your Environment in a phone browser, install Lazurio App on a computer, check where your task runs or see when you can pair Codex with ChatGPT."
updatedAt: "2026-12-30"
reviewedAt: "2026-11-05"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-desktop-access
  - lazurio-desktop-release
  - lazurio-desktop-sign-in
  - lazurio-client-access
  - lazurio-decision-register-admin-ai
  - lazurio-platform-launchpad-texts-pairing
  - lazurio-environment-0266
audience:
  - builder
  - decision-maker
  - it-admin
  - agent
---

Open your Environment’s address in a browser on your phone or computer. Sign in with the account that has access. Lazurio runs in the Environment on a Linux server.

As of 29 December 2026, [Lazurio App 0.1.15](https://github.com/Lazurio/lazurio-app/releases/tag/v0.1.15) has stable installers for Windows and macOS. On Android, iOS and Linux, use the browser. App support for these systems and access from every kind of Environment are planned.

## Where your task runs and whether you can close your laptop

A task you start in Chat runs in the Environment on the server, not on your computer or phone. You can close the browser, close your laptop or lock your phone, and the agent keeps working. Open the same Environment later to see the result. If the agent asks you something, the question waits in the thread for your answer.

| How you work | Where the agent runs | When you close your laptop |
| --- | --- | --- |
| Chat in a browser or in Lazurio App | In the Environment | The task keeps running. |
| ChatGPT Desktop with the Environment as a remote project | In the Environment | Lazurio has not verified this. Keep the computer awake until the task finishes, or start the task in Chat. |
| An agent on your computer that works in the Environment over SSH | On your computer | The task depends on your computer. Keep it awake, or start the task in Chat. |

Lazurio is phasing out the last way. To keep a Mac awake, you can use Amphetamine from [Recommended applications](/en/guide/recommended-apps/).

## Lazurio App on a computer

1. Download the stable installer for [Windows](https://github.com/Lazurio/lazurio-app/releases/latest/download/Lazurio-App-Setup.exe), [Mac with Apple silicon](https://github.com/Lazurio/lazurio-app/releases/latest/download/Lazurio-App-arm64.dmg) or [Mac with Intel](https://github.com/Lazurio/lazurio-app/releases/latest/download/Lazurio-App-x64.dmg). Run the installer on Windows. On a Mac, open the disk image and drag Lazurio App to Applications.
2. Open Lazurio App and choose **Sign in**. Use your Lazurio account. If the app opens a network sign-in in your browser, finish it there. Return to the app and select your Environment.
3. If the connection is waiting for [device approval](/en/guide/device-approval/), tell your Organization Admin you are connecting through Lazurio App. The app has its own connection to the private network. You do not need to install Tailscale separately to use the app.

<figure class="lz-diagram">
  <img src="/guide-assets/desktop-entry-en.png" alt="Illustrative mockup. Run Lazurio-App-Setup.exe on Windows or drag Lazurio App to Applications on a Mac. Choose Sign in, finish in your browser and return to the app to select your Environment." width="1040" height="1112" loading="lazy" />
</figure>

An update labelled **Lazurio App** updates the desktop app. Save your work before restarting. On Windows, stay on **Stable** as described in the [0.1.15 release notes](https://github.com/Lazurio/lazurio-app/releases/tag/v0.1.15).

## In your browser

Lazurio App’s connection works only inside the app. For a regular browser, [connect this device through Tailscale](/en/guide/tailscale-add-device/), then [sign in to your Environment](/en/guide/course/first-sign-in/). You need neither a browser extension nor a pairing code for Chat.

Pairing a standalone T3 Code client with an Environment is a separate step. As of 20 December 2026, this route is unverified on both desktop and mobile. Neither a network connection nor a pairing code gives you permission to enter an Environment.

## Phone

To check a task you started on your computer, open the same Environment in your phone’s browser. You do not need a ChatGPT pairing code.

1. For a new phone, follow the Tailscale instructions for [iPhone](/en/guide/tailscale-add-device/#iphone-and-ipad) or [Android](/en/guide/tailscale-add-device/#android). If the phone is already set up, turn on Tailscale and select your Organization’s network.
2. Open the address of the Environment where you started the task and [sign in](/en/guide/course/first-sign-in/) with an account that has access.
3. Before you continue, check the thread’s last message. If you cannot find the thread, check which Environment and account you opened.

**The address won’t open?** A connection through Lazurio App on your computer only works inside that app. Check your Organization’s rules or ask its Admin whether your phone needs [device approval](/en/guide/device-approval/).

### When pairing is possible

Experimental pairing in ChatGPT is optional. It lets you control Codex chats from the ChatGPT app on your phone. It does not connect your browser to the private network or pair a T3 Code client.

Even if **Settings → Connections → Phone** shows **Pair a phone**, pairing may not complete.

To try it, first open the Environment on a device that already has access. Sign in to ChatGPT on your phone with the same account that Codex uses in the Environment (ChatGPT Plus or higher). Lazurio offers pairing only where it detects remote control. Pairing is unavailable in Team Environments or where the Organization provides Codex access ([Sign in to your AI account](/en/guide/ai-source/)).

1. In the Environment, choose **Pair a phone**.
2. On the phone, open **Codex → Add computer** in ChatGPT and scan the QR code.
3. Wait for **Your phone is paired**. Displaying a code alone does not confirm pairing.

If the button is missing, the app has no option to scan or the connection is never confirmed, use the phone’s browser as described above. **Restart Codex** ends chats currently running in Codex.

You can find paired devices under **Paired phones**. If you lose your phone, choose **Remove access** for that device. If the phone was also approved for your Organization’s network, follow the [lost device instructions](/en/guide/device-approval/#when-you-lose-a-device).

## Computer

### ChatGPT Desktop

When you add the Environment as a remote project, the agent runs in the Environment. You do not install Lazurio on your computer.

If **Settings → Connections → Computer** offers **Connect a computer**, the
page gives you a prompt: copy it, open ChatGPT Desktop, paste it to the agent
and add the project. If the page does not offer it, work in the web
interface in your browser.

**SSH from your devices** on the same page is an advanced option. It is
offered only where SSH into the Environment is allowed.

A computer that connects this way also needs Tailscale and the access your Organization requires: see [Add a new device to the tailnet](/en/guide/tailscale-add-device/)
and [Device approval](/en/guide/device-approval/).
