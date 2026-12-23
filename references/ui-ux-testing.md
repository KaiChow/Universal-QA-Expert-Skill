# UI/UX testing

## Goal and scope

Evaluate how well users can find, understand, and complete meaningful tasks. Assess interaction quality and design as well as visible defects. Use the applicable interface conventions for Web, desktop, or mobile.

## Method

1. Identify the audience, primary tasks, device and input methods, data densities, and supported display conditions. Gather any design system, accessibility target, or established interaction conventions.
2. Walk realistic tasks from entry through completion and recovery. Record where elements are found, whether the next action is obvious, what feedback appears, and where extra navigation, repeated inputs, or unexplained decisions are required.
3. Inspect information grouping, navigation, hierarchy, emphasis, spacing, text and contrast, action placement, density, and consistency across comparable states. Test relevant widths, zoom or text size, overflow, scrolling, and overlays with representative content.
4. Trigger loading, empty, success, failure, and disabled states where possible. Try keyboard or the target input method, including tab order, focus visibility, dialogs, labeling, and actionable errors. Use a screen reader when supported and needed for a screen reader claim.
5. Separate objective UI defects, interaction defects, observed usability barriers, design-quality improvements, and preferences. Cite the applicable criterion or user task. For efficiency claims, record the observed steps or friction. For claims about typical user behavior, identify the available evidence and its limits.

## Example and typical failures

Ask whether a keyboard user can find an invoice, edit it and recover from a validation error. Observe filter discoverability, focus after opening and closing the editor, visibility of the primary action, and whether the error identifies the field and next step. A disappearing action at a supported size can be an objective defect. Giving a valid but crowded toolbar clearer grouping is generally an improvement.

## Judgment and evidence

Record page and state, data conditions, viewport/device, input method, exact interaction path, screenshots for visual findings, and observed effects. A screenshot can establish visible hierarchy or clipping in that state. It cannot establish focus order, task completion, or screen reader compatibility. For software without a user interface, record this dimension as not applicable.
