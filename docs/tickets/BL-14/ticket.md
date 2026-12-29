# BL-14 Pathways: follow an issue from first report to next step

**Project:** Optimal · **Linear:** PLA-15 · **Tag:** Product
**Status:** Backlog
**Related:** BL-13 (patient app), BL-12 (clinician view)

## Goal
When a patient reports an issue, open a pathway for it, so that anyone looking can see what the issue is, where it has got to, and whether the patient needs to see a doctor.

This is separate from BL-13 because it covers everything after the first conversation, and the clinician view shows pathways too.

## What Shabia said (29 December 2026)
> patient first reports an issue, like they have these issues, and then you open a pathway of investigating these issues. So then they can see what's going on and then whether they need to go and see a doctor or not.

> what we want is like a snapshot. So for example, if patient has an open pathway, they're getting, I don't know, like some kind of eye problem. I want the app to notify that [...] there's an eye problem and their pathway and current journey on that option. If they've had a doctor referral, if not

> if the agent says they need to go and see a doctor, the clinician is the doctor. So then the patient needs to make an appointment. [...] the doctor is only reached if the patient has managed to get an appointment, and that's if the triage system at the doctor [...] accepts it or not. So this might be a little bit outside the patient's hand. [...] If they've got an appointment booking, they can confirm they've got their booking on this date. And then once they have the booking and the appointment's passed, the agent needs to push for the patient to send the data or the outcome of the appointment.

## The journey
```mermaid
flowchart TD
  A[Patient reports an issue] --> B[Agent gathers information]
  B --> U{Urgent signs?}
  U -- Yes --> H[Get help now]
  U -- No --> C{Agent suggests seeing a doctor?}
  C -- No --> W[What to watch for, and a later check-in]
  W --> B
  C -- Yes --> D[Patient asks the practice for an appointment, outside Optimal]
  D --> E{Does the practice accept?}
  E -- No --> F[Pathway stays open, agent offers other routes]
  F --> D
  E -- Yes --> G[Patient adds the appointment date]
  G --> I[Appointment date passes]
  I --> J[Agent asks for the outcome]
  J --> K[Patient adds the outcome: advice, tests, referral or nothing further]
  K --> L[Pathway continues or closes]
```

## Acceptance criteria
1. Reporting an issue in the patient app opens a pathway. Each issue has its own, and a patient can have several.
2. A **snapshot** shows every open pathway: the issue, the current step, any appointment or referral, and what happens next. It appears on the patient's home screen.
3. Opening a pathway shows the full journey: steps done, the current step, what comes next, and the photos, notes and results attached to it.
4. When the agent suggests seeing a doctor, the pathway says it is the agent's suggestion and that the patient needs to ask their practice for an appointment.
5. The patient can record that they asked for an appointment, that the practice declined, or that they have a booking and its date. They can change or cancel the date.
6. Once the appointment date has passed, the agent asks for the outcome and reminds the patient until they add it, or say they didn't go or don't want to share it.
7. The patient can add the outcome by typing, voice note, photo or document. The agent shows what it understood, and the patient corrects it before it is saved.
8. The patient is told in the app when a pathway needs something from them.
9. Mock data covers an eye problem with an appointment booked, one with an outcome and a referral, and eczema that has just been reported.
10. There are designs for no open pathways, a declined request, a missed appointment, an outcome that is overdue and a closed pathway.
11. The current step is shown in words as well as visually (A4, A19).

## Suggested steps
Claude's suggestion, to be agreed before building: **Reported**, **Gathering information**, **Doctor suggested**, **Appointment requested**, **Request declined**, **Appointment booked**, **Outcome needed**, **Closed**. A referral is an outcome of the appointment, recorded separately.

## Decided
- **The agent suggests, a doctor confirms.** Chosen by Shabia on 29 December 2026.
- **The doctor confirms at the appointment, not in the app beforehand.** Shabia explained this the same day. Until then the patient only has the agent's suggestion, and the pathway must not imply a doctor has seen it.
- **The suggestion comes from fixed, written rules.** Urgent signs such as sudden loss of sight lead straight to "get help now".

## Open questions
- **What if the agent doesn't suggest a doctor?** Then no doctor ever checks that. Claude suggests the agent never says "you don't need a doctor". It says what to watch for, checks in again later, and always leaves asking for an appointment open.
- **What if the practice declines?** Claude suggests the agent offers other routes, such as a pharmacist or NHS 111, and keeps the pathway open.
- **How long should the agent keep reminding the patient about the outcome?**

## Out of scope
- Booking appointments and sending real referrals. The patient does this outside Optimal and records it here.
- Linking to the NHS App, Apple Health or other services. This is being looked into separately.
- Email, text or phone notifications.

## What has to change in the knowledge base first
- **object-model.md:** add Issue, Pathway, Appointment, Outcome and Referral, with their states and who can change them.
- **content-guidelines.md:** the wording for next steps and urgent signs. "Risk", "disease" and "diagnosis" are words to avoid today.
- **privacy-and-data.md:** record each step change with who, when and why.
