# BL-12 Clinician view with a patient profile

**Project:** Optimal · **Linear:** PLA-13 · **Tag:** Product
**Status:** Backlog
**Related:** BL-13 (patient app), BL-14 (pathways)

## Goal
Help a doctor understand a patient's situation quickly at an appointment: what they reported, what their data shows and what has happened so far.

## What Shabia said (29 December 2026)
> we have a clinician UI, clinician view, patient profile. [...] They need to put some stuff in there. [...] I'm not sure exactly what to do here

> the clinician is the doctor. [...] the doctor is only reached if the patient has managed to get an appointment

## What this changes
The first version of this ticket had a list of patients waiting for a clinician to confirm the agent's suggestions. That no longer fits: the doctor isn't involved until there is an appointment, and the practice decides who gets one.

## Decision needed first
What is the clinician view for?

1. **A patient profile shared for the appointment (Claude's recommendation).** The patient shares it, and the doctor opens it before or during the visit. It is close to the invited viewer the knowledge base already has.
2. **A full clinician app.** The doctor's practice uses Optimal, with a list of its own patients and their upcoming appointments. This is a second product for a new kind of customer.
3. **No clinician view for now.** The patient shows their summary on their own phone.

## Suggested scope for option 1
Everything in this section is Claude's suggestion.

1. **Reason for the visit:** the issue in the patient's own words, and why the agent suggested a doctor.
2. **Pathway so far:** what happened and when, including earlier appointments and referrals.
3. **Biomarkers:** results that need attention first, reusing the existing list and detail pages.
4. **Shared by the patient:** photos, voice notes with transcripts, and documents, by date.
5. **Outcome:** the patient records it (BL-14). Letting the doctor add it here would be more reliable, but viewers are read only today.

## Acceptance criteria for option 1
1. The patient chooses to share a profile, sees exactly what is included, and can stop sharing.
2. The doctor can read the reason for the visit and the pathway so far without scrolling on a laptop.
3. AI-written text is labelled, and shows what it was based on.
4. Results the patient edited are marked.
5. Opening a shared profile is recorded.
6. The mock data has an eye problem and an eczema example.
7. There are designs for an expired or stopped share, and a patient with no recent data.
8. It is designed for a laptop first and still works at 320px (A28).

## Out of scope
- Booking, prescribing, messaging and real sign-in.

## What has to change in the knowledge base first
For option 1:
- **personas.md:** Dr Nair, the invited viewer, becomes a doctor seeing the patient at an appointment.
- **object-model.md:** let a share include pathways, photos, voice notes and documents. Decide whether a viewer can add an outcome.
- **information-architecture.md:** add the shared patient profile.

Option 2 also needs a Clinician role, a practice, and rules for how patients agree to it.

## Open questions
- Which of the suggested sections matter most, and is anything missing?
- Doctors usually identify patients by date of birth, but Optimal never stores it. Claude suggests keeping that rule.
