# BL-13 Patient app: tell an AI agent what's going on

**Project:** Optimal · **Linear:** PLA-14 · **Tag:** Product
**Status:** Backlog
**Related:** BL-14 (pathways), BL-12 (clinician view)

## Goal
A mobile app where a patient tells an AI agent what is wrong, adds their health data, and gets a clear summary they can check.

## What Shabia said (29 December 2026)
> we need an AI agent version of a patient app. So the patient app is like mobile view only, but we can just link it from somewhere in the header or something for now. [...] you have a chat interface and you can talk to an agent, and the patient just uploads their latest sheet of biomarkers or health data, hospital records, everything like that. So then they just add photos, images, or voice note what's going on. So it's like a patient triage system with their data summary.

## User story
As a **patient** with a new problem, I want to describe it in my own words and add what I already have, so that I don't have to work out which details matter.

## Acceptance criteria
1. The patient app is designed for a phone only and is linked from the main header.
2. The home screen shows the patient's data summary, any open pathways (BL-14) and a way to start talking to the agent.
3. In the chat, the patient can type, add a photo, record a voice note, or upload a results sheet, health data or a hospital record.
4. The agent asks one question at a time and says why it is asking.
5. The agent shows what it understood from each upload. The patient can correct it before it is saved.
6. The conversation ends with a summary the patient checks. If they reported an issue, it opens a pathway.
7. It is always clear that the patient is talking to an AI and not a person.
8. If something sounds urgent, the agent stops the questions and shows how to get help now.
9. There are designs for an unreadable upload, microphone or camera access refused, no connection, and an agent that doesn't understand.
10. Everything works by keyboard and screen reader. Voice notes have a transcript, and new messages are announced (A24).
11. The patient can come back to the chat to add an appointment date or the outcome of an appointment (BL-14).

## Out of scope
- A native iPhone or Android app. This is a mobile web view.
- Real patient data. Everything stays invented.

## What has to change in the knowledge base first
- **personas.md:** add the patient as someone with a new problem, not only someone tracking biomarkers.
- **content-guidelines.md:** says Optimal "explains; it never diagnoses, prescribes or predicts disease". Add how the agent speaks and what it must never say.
- **object-model.md:** add conversation, message, attachment and summary. Results can only come from a lab report, device or manual entry today, so hospital records and photos need a place.
- **privacy-and-data.md:** add rules for photos, voice recordings and hospital records.

## Open questions
- **Scripted or real AI?** Claude suggests a scripted conversation first. It needs no backend, costs nothing to run on the public site and always demonstrates the same way. A real model can follow in its own ticket.

## Decided
- **How far the agent can go:** it suggests seeing a doctor. The doctor confirms at the appointment, if the patient gets one (Shabia, 29 December 2026). Details are in BL-14.
