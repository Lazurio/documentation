---
title: "When somebody leaves the Organization"
description: "How an Organization Admin removes a person's network access with one confirmation, what that closes, what to do next and what to do when the network does not answer."
stableId: lazurio-doc-guide-remove-a-person
locale: en
summary: "How an Organization Admin removes a person's network access with one confirmation, what that closes, what to do next and what to do when the network does not answer."
updatedAt: "2026-12-30"
reviewedAt: "2026-12-30"
reviewOwner: Matej Suchanek
secondReviewOwner: Pablo AI
trustCritical: true
sourceRefs:
  - lazurio-environment-access-model
  - lazurio-decision-register-access-0245-0247
  - lazurio-github-identity
audience:
  - decision-maker
  - it-admin
  - agent
---

When somebody leaves, you need to cut them off from the company's Environments quickly and reliably. An Organization Admin does that on the devices page with one confirmation. The network disconnects all of the person's devices at once, even if they have something open at that moment.

**Where to find it.** Removal is on the same page where you approve devices, in the section **Lidé v Organizaci** (People in the Organization). The page is in Czech today, so this guide gives its labels in Czech with a translation. If you do not see the section, your Organization has not switched it on yet. In that case ask the operator of your network to remove the person.

## Remove a person step by step

1. **Open your Organization's devices page** from an approved computer and find **Lidé v Organizaci**.
2. **Click Odebrat přístup (Remove access) next to the person.** The page first shows which devices this concerns and what will happen. Nothing has changed yet.
3. **Click Odebrat a potvrdit klíčem (Remove and confirm with a key)** and confirm with your security key.
4. **Wait for the list.** It is done only when you see **Přístup odebrán** (Access removed) and the time since when it holds in the network. Below it are **Co se zavřelo** (What closed) and **Co ještě zbývá** (What is left).

You cannot remove an Organization Admin this way, not even yourself. An Organization Owner takes the role away first.

**Does the page say it does not know whether the removal was written?** Reload it and look at the person in the list. If no removal is shown there, repeat it.

## What closes and what does not

| Closes at once | Does not close by itself |
| --- | --- |
| Open windows of your Organization's Environments and new sign-ins from all of the person's devices | A task they gave an agent earlier: it finishes in their Work Environment, but they cannot reach the result |
| SSH into the Organization's Environments | Their Work Environment: it runs until the Organization Owner has it stopped |
| Links from their Personal Environment into the Organization | A phone paired through the ChatGPT app: it works while the Work Environment runs |
| Approval of a new device: while the removal holds, none can be approved for them | Repositories and Teams on GitHub |
| | Files they downloaded and passwords they saw |

The person can still reach other Organizations. Their Personal Environment stays theirs, and nothing changes for colleagues.

## What to do next

1. **GitHub.** An Organization Owner removes the person from the Teams and the Organization. That closes the repositories and, within 5 minutes, also the web of Environments that can be reached outside this network.
2. **Work Environment.** When its running work has finished, ask an Organization Owner to have it stopped. The data in it stays. If it cannot wait, it can be stopped at once.
3. **Autonomous Environment.** If the person was responsible for one, name somebody else.
4. **Passwords.** Change important passwords and keys the person had access to.

## When the person comes back

Only an Organization Owner ends a removal: one change of the Organization's settings takes the person out of the list of members and a later one adds them again. You then approve each of their devices again. A stopped Work Environment cannot be started again yet, so the person gets a new one.

## When the network does not answer

Instead of the list you see **Síť teď neodpovídá** (The network does not answer now), or the page does not open at all. Until it does, the last rules hold: open connections go on and new ones pass. If you have to remove access now, go in this order:

1. **Web.** An Organization Owner removes the person from the Team and the Organization on GitHub. If they enter through a Lazurio account, also remove their assignment, role or membership in the Organization overview. The web closes within 5 minutes.
2. **SSH, links and running work.** Call the operator of the server to stop the person's Work Environment. The data stays.
3. **Team Environment.** The person's SSH into it stays until the network is back. If that cannot wait, the operator of the server stops the Team Environment for everybody.
4. **When the network is back,** remove the person the usual way and check the list **Co se zavřelo**.

Keep the contact of the server's operator somewhere outside Lazurio, so that you have it during an outage too.

## Related

- [Device approval](/en/guide/device-approval/), including what to do when only a device was lost
- [How to ask the Organization Admin](/en/guide/ask-the-admin/)
