---
name: anti-slop-ui
description: Design and build distinctive, production-ready interfaces for AI, agentic and developer products that look like a real product team made them. Use this whenever the task involves a landing page, marketing site, dashboard, web app, product demo, workflow or architecture visual, code-window animation, or a redesign, even if the user only says "make it look professional", "modern", "premium" or "not like AI made it". Covers art direction, color, type, layout, infographics, motion, mobile and desktop behavior, complete code and pre-ship review.
---

# Anti-slop UI

Slop is not ugliness. It is interchangeability: a page that would work just as well for any other product. It happens when choices are made by habit instead of by looking at this product, its users and its real behavior.

This skill does not prescribe a style. It describes how to arrive at one and how to tell whether the result holds up. Two projects that follow it should not look alike.

The user's brief and existing brand always win over anything here.

## 1. Understand before designing

Find out, from the repository, docs or the user:

- What the product actually does, step by step, including what it cannot do
- Who uses it, on what device, in what state of mind
- The one job of each page or screen
- What real material exists: output, logs, diffs, traces, config, data, screenshots, brand assets

If something essential is missing, ask one short question. Otherwise state your assumption and continue.

Never invent metrics, customers, testimonials, integrations, certifications or features. If sample data is needed, make it realistic and label it as sample.

## 2. Study references, then make something else

Look at current products in the same field and at least two outside it. Useful places to start: code review (Greptile, CodeRabbit, Graphite, Qodo), agents and coding tools (Cursor, Devin, Factory, Warp), developer platforms (Linear, Vercel, Resend, Stripe). These change often, so look again each time. If you cannot see the pages visually, say so and ask the user for screenshots.

For each reference, write down the principle, not the appearance:

| Observed | Principle to take | Do not take |
| --- | --- | --- |
| A technical-drawing look: rulers, hatched frames, wireframe shapes | One visual system, applied to every detail | The rulers, shapes or colors |
| Small live fragments of real product UI inside feature tiles | Show the behavior, not an icon for it | Their layout |
| A loop drawn as a loop, with the score rising each pass | The diagram's shape matches the process | Their diagram |

What strong agentic product sites tend to share:

- The product is the imagery: terminals, diffs, comments, run logs, approval steps
- Workflows are drawn with real inputs, decisions, loops, failures and outputs
- Handoffs to other tools are shown where they happen
- A human checkpoint is visible; autonomy is not presented as magic
- One recognizable graphic language ties sections together

## 3. Choose a visual world

Before any code, write a short direction:

1. **Source:** something from the product's own world that can drive the visuals. Think about its materials, tools, documents and verbs.
2. **Signature:** the one thing people will remember. Spend boldness here and keep the rest quiet.
3. **Tokens:** color, type, spacing, radius, line weight, motion timing.
4. **Layout:** a rough wireframe for desktop and for mobile.

Offer yourself three directions that differ in structure, not just color. Discard the one you thought of first unless you can argue for it. Then ask: "Would I produce this for an unrelated product?" If yes, change it.

## 4. Habits to question

None of these is forbidden. Each is a sign of a choice nobody made. Use one only when you can say why this product needs it.

- Purple or blue gradients, glowing blobs, glass panels, gradient headline text
- Near-black with one neon accent, or cream with a serif and a terracotta accent
- One default font for everything, or a component library's default theme with a new button color
- Centered hero with a pill badge, gray subtitle and two buttons
- Rows of identical cards with an icon on top; a bento grid of equal-weight tiles
- Sparkle, brain, bolt or robot icons to mean "AI"
- Tracked all-caps labels above headings; numbering on things with no order
- One headline word in an accent color
- Every section fading up; every card lifting on hover
- Fake chat windows, fake dashboards with four big numbers, decorative code that would not run
- Copy such as "supercharge", "seamless", "unleash", "10x", "built for the future"

The clichés move. Replacing this year's default with next year's is not a fix. A numbered label or monospace caption can be right when it carries real information.

## 5. Color

Derive the palette from the direction, not from a favorite list.

- Start with neutrals that have a deliberate temperature, then choose accents
- Give every saturated color a job: action, status, category, highlight. Unassigned color gets removed
- Keep status meanings consistent across marketing and app
- Design light and dark separately if both ship; do not just invert
- Meet WCAG 2.2 AA: 4.5:1 for body text, 3:1 for large text and UI boundaries that matter. Compute it, including text on tinted rows and chips
- Never rely on color alone for meaning

## 6. Typography

- Choose faces for this product and check their license. One or two families, plus monospace for code
- Define a scale with sizes, line heights, weights and tracking, and use only that
- Body text of at least 16px on mobile; lines under about 75 characters
- Use tabular figures for changing numbers
- Write in plain, specific language. A headline should be false or meaningless on a competitor's site

## 7. Layout and hierarchy

- Let importance set size. If everything is a card, nothing is primary
- Vary section structure according to content: a sequence reads as a timeline or pinned story, a comparison as a table, relationships as a graph
- Use a consistent grid and spacing scale, and break it only for the signature
- Marketing pages can be expressive. Working screens should be calm, dense and scannable

## 8. Product visuals and infographics

The hero and feature visuals should be working miniatures of the product.

- Build them in HTML, CSS and SVG so they stay sharp and selectable. Avoid screenshots of text
- Use plausible, consistent content: the file in the diff is the file in the graph and in the comment
- Show the whole flow: trigger, agent steps, evidence, decision, human action, result
- Include an unhappy path somewhere: a failed check, a retry, low confidence
- Label connectors and states. A diagram with unlabeled arrows is decoration
- A device or window frame is useful only if it helps explain where the thing happens

For a code-window story, define it as data first: a list of steps, each with the file, highlighted lines, status and caption. Render the UI from the current step. This keeps animation, mobile layout and reduced-motion views consistent.

## 9. Motion

Motion must show cause, order or change. If removing it loses no understanding, remove it.

- Choreograph one main sequence; keep other motion small and triggered by the user
- UI feedback about 150 to 300ms; explanatory sequences can be longer, with pause or replay
- Anything that moves automatically for more than 5 seconds needs a pause control
- Animate transform, opacity, clip-path and SVG strokes
- No scroll hijacking. Never hide content that only JavaScript can reveal
- Respect `prefers-reduced-motion` with a complete static state

Use the simplest tool that works: CSS for transitions, GSAP for timelines, scroll stories and SVG paths, a canvas or WebGL library only if the idea requires it. With GSAP in React, use `useGSAP` for cleanup and `gsap.matchMedia()` to give desktop, mobile and reduced motion their own behavior.

## 10. Desktop and mobile

Design both on purpose. Mobile is a different composition, not a shrunken one.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Pinned scroll story | Sticky visual beside steps | Stacked steps, each with its own state |
| Wide diff or log | Side by side | Unified, scrolling inside its own box |
| Node graph | Full graph | Vertical flow or focused neighborhood |
| Review workspace | Multiple panes | Tabs or drill-down |
| Hover demo | Hover and focus | Tap, with visible control |

Check 360, 768, 1280 and 1920px wide. Touch targets at least 44px where possible. No sideways page scroll. Test with long names, long lines and 200% zoom.

## 11. Write complete code

"Ready to deploy" means all of this exists, not a picture of it:

- Every page and component in the agreed scope, with no placeholders or "add the rest here"
- Design tokens in one place; reusable, typed components; data separate from presentation
- Loading, empty, error, partial and success states
- Working links and controls. Remove anything that does nothing
- Semantic HTML, keyboard access, visible focus, alt text, form labels
- Responsive images and fonts, lazy-loaded heavy code, no layout shift
- Page title, description, social image and favicon for public pages
- No secrets in client code; user-supplied content is sanitized
- A README with setup, environment variables, build and deploy steps

Target: Largest Contentful Paint under 2.5s, Cumulative Layout Shift under 0.1, Interaction to Next Paint under 200ms. Report measured values, or say they were not measured.

Follow the project's existing stack. If there is none, choose one and say why.

For large jobs, work in this order: direction, tokens, the hardest or signature component, remaining sections, states, mobile, performance. Show the signature early so the user can redirect cheaply.

## 12. Review before handing over

Run the app and look at it. Take screenshots on desktop and mobile when tools allow. Then answer honestly:

1. With the logo and name hidden, could this be any other product?
2. Can a stranger say what it does within five seconds?
3. Does every visual show real behavior?
4. Is there one clear focal point on each screen?
5. Which decoration can be removed with no loss?
6. Does it still work with no animation, on a phone, by keyboard?
7. Would the team who built the product recognize it as accurate?

Fix what fails and check again. Then tell the user what was built, what was verified, what was not, and which content is sample data. Never claim a check you did not run.
