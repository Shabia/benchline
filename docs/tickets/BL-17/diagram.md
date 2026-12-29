# BL-17 diagram: how a colour reaches the screen

```mermaid
erDiagram
  PALETTE_COLOUR ||--|{ JOB : "is pointed to by"
  JOB ||--|{ COMPONENT : "colours"
  JOB ||--o{ SCREEN : "colours"
  PALETTE_COLOUR ||--|| SWATCH : "is shown once on the page as"
  COLOUR_CHECK ||--|{ PALETTE_COLOUR : "compares and counts uses of"
  PALETTE_COLOUR {
    string name
    string hex "written once"
  }
  JOB {
    string name "such as fg-primary"
    string palette "a palette colour, never a hex"
  }
```
