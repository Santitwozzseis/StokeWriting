# Project memory

## Product intent & audience

- Android-first app for CJK (Chinese, Japanese, Korean Hanja) writing practice and dictionary lookup.
- Built as an Expo / React Native UI prototype; audience is language learners practicing character writing and vocabulary lookup.
- MVP scope: Practice tab (home) + Dictionary tab with tab navigation.

## Brand personality & voice

- Polished, focused, educational tool feel — calm and study-oriented rather than gamified.

## Visual design & UX direction

- Color system: teal, cream, coral, deep navy palette.
- Responsive cards for content; touch-first interactions (touch-enabled writing canvas).
- Practice tab: mode switching across Guided, Encode, Listen, Sandbox; canvas with guide strokes, stroke progress, audio playback, and clear controls.
- Dictionary tab: multi-script search, language filters, handwriting lookup entry panel, Hanja-first Korean results, practice deck save actions.
- Avoid unsupported React Native font weights (caused type errors); verify styling compatibility with RN's limited `fontStyle`/weight support.
- Mobile/tablet responsive behavior expected (Android phones primarily).

## Decisions, constraints & rationale

- Framework: Expo; TypeScript enforced (type check passes; Expo web export used as bundle validation).
- Practice is the default/home tab; Dictionary is secondary tab.
- Hanja treated as first-class for Korean results.
- Demo/local data used for dictionary results and practice deck — no backend yet; persistence is a known follow-up.

## Open questions & assumptions

- Backend/API for dictionary data and deck persistence not connected — data is UI demo only.
- Audio sources for Listen mode and stroke-order data assumed bundled/local; sources unconfirmed.
- Android-only priority; iOS/web support not addressed.