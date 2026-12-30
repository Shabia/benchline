# BL-17 user flow: adding or changing a colour

```mermaid
flowchart TD
  A[A screen needs a colour] --> B{Does a colour in the palette fit?}
  B -- Yes --> C[Use the job that points to it]
  B -- No --> D[Propose it to Shabia with its new job]
  D -- Not approved --> B
  D -- Approved --> E[Add it once to the palette and point a job to it]
  C --> F[Run the build]
  E --> F
  F --> G{Colour check}
  G -- Lookalike, unused, hard-coded or unknown name --> H[Build stops and names the problem]
  H --> B
  G -- Passes --> I[Swatch and jobs update on the design system page]
  I --> J{Contrast high enough?}
  J -- No --> K[The page says Too low] --> B
  J -- Yes --> L[Shabia reviews it]
```

The page only reads a file in the app, so it has no loading, offline or permission states.
