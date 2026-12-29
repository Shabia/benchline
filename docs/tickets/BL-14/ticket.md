# BL-14 Pathways: follow an issue from first report to next step

**Project:** Optimal · **Linear:** PLA-15 · **Tag:** Product
**Status:** Backlog
**Related:** BL-13 (patient app), BL-12 (clinician view)

## Goal
When a patient reports an issue, open a pathway for it, so that anyone looking can see what the issue is, where it has got to, and whether the patient needs to see a doctor.

This is separate from BL-13 because the patient app and the clinician view both show the same pathways.

## What Shabia said (29 December 2026)
> patient first reports an issue, like they have these issues, and then you open a pathway of investigating these issues. So then they can see what's going on and then whether they need to go and see a doctor or not.

> what we want is like a snapshot. So for example, if patient has an open pathway, they're getting, I don't know, like some kind of eye problem. I want the app to notify that [...] there's an eye problem and their pathway and current journey on that option. If they've had a doctor referral, if not

## Acceptance criteria
1. Reporting an issue in the patient app opens a pathway. Each issue has its own, and a patient can have several.
2. A **snapshot** shows every open pathway: the issue, the current step, whether there is a doctor referral, and what happens next. It appears on the patient's home screen and in the clinician's patient profile.
3. Opening a pathway shows the full journey: steps done, the current step, what comes next, and the photos, notes and results attached to it.
4. The patient is told in the app when a pathway opens, moves on or needs something from them.
5. The pathway says plainly whether the patient needs to see a doctor, and who or what decided that.
6. Mock data covers an eye problem with a referral, and eczema that has just been reported with no referral.
7. There are designs for no open pathways, a closed pathway, and one waiting for the patient.
8. The current step is shown in words as well as visually (A4, A19).

## Suggested steps
Claude's suggestion, to be agreed before building: **Reported**, **Gathering information**, **With a clinician**, **Next step agreed**, **Closed**. A referral is recorded separately: **No referral**, **Referral requested** or **Referred**.

## Decision needed first
Who decides whether a patient needs to see a doctor? The knowledge base rules out diagnosis and medical advice today, so this has to change on purpose. Whatever Shabia chooses, urgent signs such as sudden loss of sight always lead straight to "get help now".

1. **The agent suggests, a clinician confirms (Claude's recommendation).** The agent suggests a next step from fixed, written rules. The patient sees it as a suggestion until a clinician confirms it.
2. **The agent decides.** The patient gets an answer straight away with no clinician involved. This is the furthest from the current rules and the hardest to justify as safe.
3. **Only the clinician decides.** The agent collects and summarises. This is the closest to the current rules, but the patient waits for an answer.

## Out of scope
- Booking appointments and sending real referrals.
- Email, text or phone notifications.

## What has to change in the knowledge base first
- **object-model.md:** add Issue, Pathway and Referral, with their states and who can change them.
- **content-guidelines.md:** the wording for next steps and urgent signs. "Risk", "disease" and "diagnosis" are words to avoid today.
- **privacy-and-data.md:** record each step change with who, when and why.
