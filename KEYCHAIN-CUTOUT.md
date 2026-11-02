# Transparent keychain revision
Branch: experiment/immersive-editorial-b only. No production changes.

## Asset
Source: public/images/keychain-apel-960.webp.
Built-in ImageGen background-extraction edit, followed by transparent-padding trim, responsive resize and WebP compression with alpha preserved.
Outputs:
- public/images/keychain-cutout-720.webp: 255x720, 48,408 bytes.
- public/images/keychain-cutout-1200.webp: 424x1200, 90,896 bytes.
The original photograph remains unchanged. Catalog photos still use the originals.
Removed hero print frame, white rectangle and figcaption text. Original engraving on the silver star remains part of the photographed product.

## Final prompt
Use case: background-extraction. Edit target is the supplied product photo. Remove ONLY the white background, including all white areas inside the metal carabiner, ring and hollow flower-shaped connector. Return a genuine transparent alpha cutout of this exact photographed keychain. Preserve the same silhouette, proportions, pose, arrangement, metallic finish, colors and photographic details: silver carabiner and ring, red bead, small silver star with its original engraving, hollow metal flower connector, green star, silver beads, and red apple charm with cream face and two black eyes, orange stem and green leaf. Do not redesign, add or remove any product part. Keep the original engraving on the silver star as part of the real product. No white rectangle, no frame, no ground shadow, no added captions, no added brand text, no watermark. Keep entire keychain within the canvas with a little transparent padding. Intended asset: floating product hero on an existing website.

## Motion
The scroll mapping remains on the outer figure. An inner keychain-sway wrapper pivots near the hook, rotates -4 to +4 degrees, bobs vertically and changes perspective by -9 to +9 degrees.
CSS duration: 5.6 seconds desktop, 6.2 seconds mobile.
The existing keyboard-accessible reduced-motion button stops both scroll choreography and idle movement.
An IntersectionObserver and document visibility handler pause the CSS animation offscreen or in a hidden tab. System reduced-motion disables the animation.

## Verification
- Image metadata confirms WebP alpha on both sizes.
- Composite on blush inspected: no white background, including inside hardware openings.
- Browser confirms transparent figure background and zero hero figcaptions.
- Browser transform matrices change while idle.
- Static mode confirms animation-name:none and transform:none.
- Build and existing scroll/contrast checks pass.
- Desktop and mobile browser inspection, final hosted status and URL recorded in outputs/redesign-b-review/CUTOUT-RESULT.md.
- The earlier report's native-device limitation still applies.
