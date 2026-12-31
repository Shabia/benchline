# BL-11 user flow and states, part 3: light and dark

```mermaid
flowchart TD
  A[Open any page] --> B{Chosen a theme in this browser before?}
  B -- Yes --> C[Show the chosen theme]
  B -- No --> D{Is the device set to dark?}
  D -- Yes --> E[Show Midnight]
  D -- No --> F[Show Ribbon]
  C --> G[Use the Dark theme switch]
  E --> G
  F --> G
  G --> H{Can the browser save the choice?}
  H -- Yes --> I[Theme changes, and stays on every page and visit]
  H -- No, storage is blocked --> J[Theme changes until the page is reloaded]
```

```mermaid
stateDiagram-v2
  [*] --> FollowsDevice
  FollowsDevice --> Light : switch turned off
  FollowsDevice --> Dark : switch turned on
  Light --> Dark : switch turned on
  Dark --> Light : switch turned off
```

If JavaScript is off, the pages still follow the device, but the switch does nothing. Owners and viewers have the same switch.
