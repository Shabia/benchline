# Content guidelines

## Voice and tone
- **Clear, calm, specific.** Lab work has real consequences. Write like a competent colleague: state facts, say what to do next, no drama and no jokes.
- **British English** spelling and conventions (colour, cancelled, organise, licence as a noun).
- **Plain words.** "Start", not "Initiate". "Can't", not "Unable to". Avoid jargon the user didn't introduce, but use correct lab terms (calibration, QC, run, sample, reagent).
- **No long dashes.** Use a full stop, comma, colon or brackets instead.

## Capitalisation and punctuation
- **Sentence case everywhere:** page titles, buttons, headings, table headers, tabs. "Start sample run", not "Start Sample Run".
- No full stop on labels, buttons, headings or single-sentence toasts. Use full stops in descriptions and messages with more than one sentence.
- Use numerals for all numbers ("3 instruments").

## Naming things
Use these terms exactly. Do not introduce synonyms.

| Use | Do not use |
| --- | --- |
| Instrument | Device, machine, asset |
| Run | Job, batch, experiment |
| Sample | Specimen, tube |
| Site | Lab, location, facility (in the UI) |
| QC check | Quality check, validation |
| Override | Bypass, skip, ignore |
| Audit log | History, activity feed |

State labels come from `object-model.md` and are always written exactly: **Idle, Running, Needs calibration, Error, Offline**. Run states: **Draft, Ready to start, Blocked by checks, Running, Completed, Failed, Cancelled**.

## Buttons and links
- Buttons are verbs plus object: "Start run", "Override QC check", "Record calibration", "Clear filters".
- Never "OK", "Submit", "Yes" or "Confirm" on their own. A confirmation dialog's primary button repeats the action from its title.
- Links describe their destination: "View Sequencer Bay 2", "See audit log".

## Dates and times
- Absolute: `15 Dec 2026, 14:32`, in the **site's local time**, with the site name when sites differ ("14:32 Basel time").
- Relative for recent events in lists: "2 min ago", "3 h ago", "Yesterday". Always provide the absolute time in a tooltip or `title`, or next to it on detail pages.
- Durations: "About 3 h remaining".

## Messages

### Error message pattern
**What happened. Why (if known). What to do next.**

| Situation | Write |
| --- | --- |
| Instrument went offline mid-flow | "Sequencer Bay 2 went offline. Your selections are saved. Choose another instrument or try again when it reconnects." |
| Permission | "Only scientists and lab managers can start runs. Submit it for start and a scientist will be notified." |
| Calibration blocks run | "Sequencer 4 needs calibration (overdue since 12 Dec 2026). Calibrate it before starting a run." |
| Unknown failure | "The run couldn't start because of an unexpected error. Nothing was changed. Try again, and if it happens again contact your lab manager." |

Never: "Something went wrong", "Error 500", "Invalid input", or blame ("You entered...").

### Empty states
Say what is empty and what to do: "No instruments match these filters. Try another site or clear the state filter."

### Confirmations
Title as a question naming the action and object: "Override failed QC check?". Description states consequences and what will be recorded: "This will be recorded in the audit log with your name, the time and your reason."

### Success
Short and specific, in past tense: "Run R-1042 started", "Calibration recorded for Sequencer 4".

### Offline and stale data
"Boston is offline. Showing data from 14:05 Boston time." Never present stale data as current.
