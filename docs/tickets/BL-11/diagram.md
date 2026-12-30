# BL-11 diagram, part 1: where the UI kit page gets its content

The page adds no entities or states. This shows what it reads.

```mermaid
erDiagram
  TOKENS ||--|{ COMPONENT : "gives colour, type and shape to"
  COMPONENT ||--|{ STORY : "is shown in Storybook by"
  COMPONENT ||--|{ KIT_SECTION : "is shown on the UI kit page by"
  COMPONENT ||--o{ SCREEN : "is used by"
  TOKENS ||--|{ SWATCH : "is shown on the UI kit page by"
  TOKENS ||--|{ CONTRAST_CHECK : "is measured by"
```
