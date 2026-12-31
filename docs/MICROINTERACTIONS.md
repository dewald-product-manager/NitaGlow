# NitaGlow microinteraction research and motion spec

## Research takeaways

- A microinteraction is a small trigger-feedback pair. The feedback should stay close to the control and make the result of that exact action clear. It should not take over the screen or hold up the next action. [Nielsen Norman Group](https://www.nngroup.com/articles/microinteractions/) [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/motion)
- Keep the motion brief and proportional to the object. Material suggests roughly 250 ms for an entering transition and 200 ms for an exit as practical starting points; the full panel can take a little longer than an icon. [Material Design 3](https://m3.material.io/styles/motion/easing-and-duration)
- Shopping feedback must explain the state and preserve a useful next step. Add confirmation should make the item and bag state clear, while saved products should remain useful without forcing an account. [Baymard: Added to cart confirmation](https://baymard.com/ecommerce-design-examples/added-to-cart-confirmation) [Baymard: Product page UX](https://baymard.com/research-articles/current-state-ecommerce-product-page-ux)
- Motion is optional. Keep state and meaning available in text and icon state, and remove nonessential movement when reduced motion is requested. [W3C: Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion)

## Interaction map

| Trigger | Feedback | Timing and movement | User reward |
| --- | --- | --- | --- |
| Open shop menu | Panel eases into place with a small opacity change | 260 ms enter, 220 ms exit; 12 px enter / 6 px exit; no overshoot | Clear, calm access to browsing |
| Open Nita | Panel settles in; her mark gives one small hello and a faint ring | 270 ms panel; 300 ms mark; 3 px mark travel, scale .94 to 1 | Nita feels present without a full-screen character show |
| Save a product | Heart fills, makes one small pop, and the “Saved for later” toast offers “View saved” | 300 ms; scale .90 to 1.07 on phone, .94 to 1.04 on larger screens; no rotation | Immediate proof plus a useful next step |
| Add product to bag | Button changes to “Added” and the check draws; bag count makes a restrained pop | 220 ms check; 240 ms count; scale tops at 1.035 | Confirms this exact product was added |
| Submit checkout | Button label changes and a small progress ring turns while the request is pending | Continuous only while pending; stops as soon as the request resolves; hidden when reduced motion is on | Reassures that the action was received and is processing |
| Order confirmed | Success icon settles, check draws, and a faint single halo fades | 340 ms check; 520 ms halo; scale peaks at 1.025 on phone and 1.02 on larger screens | Marks a meaningful completed step without confetti |

## Guardrails

- No shake, wobble, elastic bounce, spinning decorative marks, or repeated celebration loops.
- Animate opacity and transforms for motion feedback; keep layout size and surrounding content still.
- Do not use animation as the only signal. Keep the filled heart, “Added” label, bag count, pending text, and order details visible as state.
- Menu and assistant open and close in the same spatial direction. Close finishes no later than the sheet's dismissal timer.
- Reduced-motion preference removes nonessential movement. The check remains visible and checkout progress remains labeled.
- Apply desktop variants with smaller travel and overshoot than phone variants.
