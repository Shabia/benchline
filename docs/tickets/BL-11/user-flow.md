# BL-11 user flow, part 1: the UI kit page

```mermaid
flowchart TD
  A[Open /ui-kit] --> B[See colours, contrast and type]
  B --> C[Scroll to a component]
  C --> D{Does it respond?}
  D -- Dialog --> E[Open it, then close it with a button or Escape]
  E --> C
  D -- Toast --> F[Dismiss it, then bring it back]
  F --> C
  D -- Nothing to open --> C
  B --> G{Is a colour pair too close?}
  G -- Yes --> H[The table says Too low]
  G -- No --> I[The table shows the contrast and what it needs]
  A --> J[Use the header to go to the app]
```

- **Empty and error:** the page has no data of its own to load. It shows the empty state and the error toast as examples.
- **Offline:** the page is built ahead of time, so it either loads or the browser says it can't.
- **Permissions:** the same for owner and viewer. It shows no one's results beyond the demo data.
