# Privacy and data

Health data is sensitive. Optimal treats every result as belonging to the person, and makes every change and every share traceable.

This is a fictional demo with synthetic data. The rules below are design requirements, not a claim of regulatory compliance.

## Principles
1. **The person owns their data.** They can see, export and delete all of it.
2. **Collect the minimum.** No date of birth, no age, no address. Sex is optional and only used for reference ranges.
3. **Nothing is shared without an explicit choice,** and every share can be revoked.
4. **Originals are never overwritten.** Edits keep the original value, who changed it, when and why.
5. **Traceable.** Every edit, share, export, deletion and failed import creates an audit event.

## What creates an audit event
| Action | Reason required? |
| --- | --- |
| Result added (upload or manual) | No |
| **Result edited** | **Yes** |
| **Result deleted** | **Yes** |
| Source connected, failed, reconnected | No |
| **Share granted** | No (but the viewer and expiry are recorded) |
| Share revoked or expired | No |
| Viewer opened shared results | No |
| Data exported | No |
| Biological age recalculated | No |

## What every audit event records
- **Who:** the person, a named viewer, or System.
- **When:** date and time in the person's local time.
- **What:** in plain words, with a link to the object; for edits, the original and new values with units.
- **Why:** where required.

## Rules for the UI
1. **The audit log is append-only.** No edit or delete actions on it anywhere.
2. **Edited values are always marked** ("Edited") wherever they appear, with the original value one click away. Viewers always see the marker.
3. **Reason required before saving an edit or deletion.** Minimum 10 characters, with a character count.
4. **Confirm before sharing, revoking or deleting** with a `Dialog`. Deleting uses `role="alertdialog"` and says it cannot be undone.
5. **Sharing is visible.** The Sharing page lists every active viewer with expiry; the header shows a read-only banner when a viewer is looking.
6. **Old and failed data is labelled.** Results from stale or failed sources show their date; never imply they are current.
7. **No third-party tracking on health pages** (no analytics on result values).

## Readable audit entries
> **You** edited LDL cholesterol on 3 Dec 2026 from 36 to 3.6 mmol/L. Reason: "Lab report decimal misread on import." 4 Dec 2026, 09:12.

> **Dr Priya Nair** (viewer) opened your shared results. 5 Dec 2026, 14:40.
