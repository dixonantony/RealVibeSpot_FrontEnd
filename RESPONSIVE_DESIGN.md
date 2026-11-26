# Responsive design

The navigation collapses to a native expandable menu. The trending row scrolls within its own region. The editorial feature stacks below 760 CSS pixels, and shelves use auto-fitting grids based on readable card widths. Comparison tables scroll within a labelled focusable region. The site caps the main layout at 82 rem and article copy at 70 characters in the selected serif font.

The matrix in `tests/portal.spec.ts` covers compact mobile through ultrawide sizes and one phone landscape viewport. Desktop browsers emulate dimensions. Physical touch, mobile browser and TV behavior require device testing.