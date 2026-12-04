# UI/UX guidelines

## Recruiter journey
Hero: clear role, concise value proposition, resume and project actions.
Projects: strongest relevant work first; visible live and source links.
About/experience: concise factual timeline.
Skills: grouped by practical capability, not arbitrary proficiency percentages.
Contact: direct, low-friction ways to reach the developer.

## Project detail pages
Use problem, solution, responsibilities, stack, architecture, technical decisions, challenges, outcomes and links. Label unavailable metrics rather than inventing them. Architecture diagrams must match the implementation.

## Responsive behavior
Start with mobile layouts. Check 320, 375, 768, 1024 and 1440px widths; no unintended horizontal scrolling. Navigation must work with touch and keyboard. Cards and technical content should wrap gracefully. Use responsive images and stable dimensions.

## Accessibility
Target WCAG 2.2 AA. Use semantic landmarks, logical heading hierarchy, skip navigation, descriptive links, meaningful alt text and visible keyboard focus. Maintain at least 4.5:1 contrast for normal text and 3:1 for large text. Aim for 44px touch targets; meet applicable AA minimums. Ensure dialogs and menus manage focus correctly. Do not rely on color alone.

## Motion
Use restrained transitions (roughly 150–250ms) for meaningful feedback. Respect prefers-reduced-motion. Avoid scroll hijacking, mandatory intro animations, custom cursors and distracting continuous motion.

## Interaction
Keep resume, GitHub, live demo and contact links discoverable. Verify downloads and external URLs. Provide appropriate loading, empty, error and success states where applicable. Never display fake activity, availability or contact success. Avoid adding forms without a working submission mechanism.

## Review
Check keyboard-only navigation, mobile menu, theme contrast, broken links, zoom at 200%, reduced motion and representative desktop/mobile screenshots. Automated accessibility checks complement, not replace, manual review.
