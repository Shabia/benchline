# BL-12 Clinician view with a patient profile

**Project:** Optimal · **Linear:** PLA-13 · **Tag:** Product
**Status:** Backlog
**Related:** BL-13 (patient app), BL-14 (pathways)

## Goal
Let a clinician see which patients need attention, open one, and understand their situation quickly: what they reported, what their data shows and what happens next.

## What Shabia said (29 December 2026)
> we have a clinician UI, clinician view, patient profile. [...] They need to put some stuff in there. [...] I'm not sure exactly what to do here

## Suggested scope
Shabia asked for the view but wasn't sure what goes in it. Everything in this section is Claude's suggestion.

**Patient list**
- Each patient's name, open pathways, what they are waiting for and when they last sent something.
- Patients waiting for the clinician come first.

**Patient profile**
1. **Summary:** a short account of what is going on, with links to where each statement came from.
2. **Open pathways:** each issue, its current step and whether there is a referral.
3. **Biomarkers:** results that need attention first, reusing the existing list and detail pages.
4. **Shared by the patient:** photos, voice notes with transcripts, and documents, by date.
5. **Next step:** the clinician confirms or changes the suggested next step and gives a reason.

## Acceptance criteria
1. A clinician can go from the patient list to a profile, and from there to any pathway or biomarker.
2. AI-written text is labelled, and shows what it was based on.
3. A clinician can confirm or change a pathway's next step. The change is recorded with who, when and why.
4. The mock data has several invented patients, including one with an eye problem and one with eczema.
5. There are designs for no patients, no open pathways and a patient with no recent data.
6. It is designed for a laptop first and still works at 320px (A28).

## Out of scope
- Booking, prescribing, messaging and real sign-in.

## What has to change in the knowledge base first
- **personas.md:** Optimal is described as "for one person and their own data". Dr Nair is an invited, read-only viewer. This ticket needs a clinician who looks after several patients.
- **object-model.md:** add a Clinician role, what it can do, and its link to patients.
- **information-architecture.md:** add the patient list and patient profile.
- **privacy-and-data.md:** say how a patient agrees to a clinician seeing their data.

## Open questions
- Which of the suggested sections matter most, and is anything missing?
- Clinicians usually identify patients by date of birth, but Optimal never stores it. Claude suggests keeping that rule and using an invented patient number.
