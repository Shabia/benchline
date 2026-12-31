# BL-11 user flow, part 2: choosing a component

```mermaid
flowchart TD
  A[A screen needs a piece of UI] --> B{In the design system already?}
  B -- Yes --> C[Import it from @ds/components]
  B -- No --> D{Does shadcn/ui have it?}
  D -- Yes --> E[Add it with the installer] --> F[Change its colours, corners and type to ours] --> G[Standard components]
  D -- No --> H[Design our own] --> I[Optimal components]
  G --> J[Show it on the design system page]
  I --> J
  J --> K{Colour check and accessibility check pass?}
  K -- No --> L[Fix it] --> K
  K -- Yes --> M[Shabia reviews it]
```
