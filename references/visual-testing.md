# Visual testing

## Goal and scope

Identify observable rendering defects and changes against an approved design or baseline. Use for locations where appearance or responsive layout matters. Qualitative usability assessment also needs [UI/UX testing](ui-ux-testing.md).

## Method

1. Choose states and sizes tied to a risk. Record viewport or device, pixel ratio or scaling, platform, fonts, theme, locale, data and build.
2. Capture screenshots after a defined ready state. Use stable fixtures for data and animation where possible. Treat masked regions as excluded coverage and record the reason.
3. Compare equivalent captures. Inspect clipping, overlap, alignment, typography, persistent layout shift and action visibility. Review the diff against the design or accepted baseline before classifying it.
4. Keep approved baselines intact unless updating them is authorized. If the environment has changed, obtain a comparable capture or report the comparison limitation.

## Example and typical failures

For a responsive list, capture the same populated state on both builds at the same narrow width. If the action column is clipped, try the relevant scrolling mode and verify action availability. Typical false positives include changed dates, font substitutions, and transient loading.

## Judgment and evidence

Store expected and observed captures and any diff, together with the capture conditions, region, and affected task. Without a trusted baseline, report visible issues and observed conditions. A screenshot-only comparison is not applicable to nonvisual targets and does not establish interaction behavior.
