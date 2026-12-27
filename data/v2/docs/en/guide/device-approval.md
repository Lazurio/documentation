---
title: "Device approval in Lazurio App and Tailscale"
description: "Check why an Environment won’t open, which connection needs approval and what to tell your Organization Admin if you lose a device."
stableId: lazurio-doc-guide-device-approval
locale: en
summary: "Check why an Environment won’t open, which connection needs approval and what to tell your Organization Admin if you lose a device."
updatedAt: "2026-12-26"
reviewedAt: "2026-11-05"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-desktop-access
  - lazurio-client-access
  - lazurio-decision-register-access-0245-0247
  - lazurio-decision-register-admin-ai
  - lazurio-environment-access-model
audience:
  - builder
  - decision-maker
  - it-admin
  - agent
---

If Lazurio App opens your Environment but your browser does not, check the browser’s connection first. On the same computer, [Lazurio App and Tailscale](/en/guide/phone-and-computer/#in-your-browser) register as separate devices. Approval for one does not cover the other.

## What you do

1. **Check the network.** For browser access, [turn on Tailscale and select your Organization’s network](/en/guide/tailscale/#turn-on-tailscale-and-choose-the-tailnet). If the network is missing, follow the [device setup guide](/en/guide/tailscale-add-device/).
2. **Check which connection needs approval.** If the right network is active but the address still won’t open, ask your Organization Admin to check that connection. A failed connection alone cannot tell you whether approval is pending. If the Admin confirms approval, [check other connection problems](/en/guide/tailscale/#still-not-working).
3. **Check your account.** If you can sign in but cannot enter the Environment, ask the Admin to verify [your access to that Environment](/en/guide/course/first-sign-in/). Approving a device does not grant account permissions.

**Example message for your Admin**

> I can open my Environment in Lazurio App on my Mac. I registered Tailscale on the same Mac today at 9 am. I selected our network, but the address won’t open in my browser. Could you check the Tailscale registration?

Use a channel your Admin recognizes and replace the example details with [your device and registration time](/en/guide/tailscale-add-device/#what-happens-next).

In Lazurio's target model, an Organization that reaches its Environments
through a tailnet lets in only devices its Organization Admin approved
([decision 0245](https://github.com/Lazurio/LazurioPlatform/blob/25c72bcf6428cdb321d26b8b8d792a526c97c20b/docs/decision-register.md#0245--who-is-who-in-an-organization-its-deployment-repo-holds-the-boundaries-of-trust-and-lazurio-auth-holds-their-use)).
That decision is in force as the target, but the transition is not complete.
**How a device gets access today can still differ between tailnets**, as
[Reach an Environment through Tailscale](/en/guide/tailscale/) says. Your
Organization Admin, or your Organization's own rules, tell you how it works
in yours.

## When you need no device in the tailnet

- **A phone successfully paired through the ChatGPT app**, where your Environment offers experimental
  pairing ([Phone and computer](/en/guide/phone-and-computer/)). The phone
  needs no tailnet to control Codex this way. Its browser still needs Tailscale. You create the pairing code inside the Environment,
  though, so you must already be able to open it.

## When you lose a device

Tell the Organization Admin at once, so they remove its access. Mention both Lazurio App and Tailscale if you used both. If you paired the lost
phone through ChatGPT, also remove it under **Paired phones** in Settings →
Connections. In the target model you will be able to remove your own lost
device yourself (decision 0245). Until Lazurio offers that, the Organization
Admin does it.

## For the Organization Admin

How to approve a device today, what to check first and the target in the
Organization overview are in [For the Organization
Admin](/en/guide/tailscale-add-device/#what-happens-next).
Approving a device for the Organization's Environments opens nothing in a
person's Personal Environment.
