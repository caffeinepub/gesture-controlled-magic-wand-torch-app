# Specification

## Summary
**Goal:** Build a single-page “magic wand” torch web experience with gesture controls, a pointer-following flashlight overlay, optional device flashlight support, and preference persistence (local or synced when signed in).

**Planned changes:**
- Create a single-page UI with controls to: enable/disable gesture controls, toggle torch ON/OFF, adjust intensity, and show status (torch state, intensity, gesture active, last recognized gesture).
- Implement gesture recognition: swipe/flick (mouse/touch) to toggle, plus device shake (DeviceMotionEvent) when supported, including a “Gesture Setup” section with permission guidance and a calibration/test view showing live indicators.
- Implement an on-screen torch effect as a movable “flashlight cone” overlay that follows mouse/touch position; intensity updates the effect in real time; OFF state removes/dims the effect.
- Attempt real device flashlight control via camera APIs (getUserMedia + torch constraints) behind a “Use device flashlight (if available)” toggle, with permission prompts and graceful fallback/error messaging.
- Persist preferences per signed-in user in a single Motoko canister keyed by principal; when signed out, store locally and show whether settings are “Saved locally” or “Synced to account,” with a sign-in prompt.
- Apply a consistent readable “mystical” theme (not blue/purple-dominant) across main screen, gesture setup, and settings.
- Add and use generated static image assets from `frontend/public/assets/generated`, with graceful UI fallback if assets fail to load.

**User-visible outcome:** Users can use a wand-like torch UI to toggle light via gestures or controls, move the light with their pointer/touch, adjust intensity, optionally use the device flashlight when supported, and have their settings persist locally or sync when signed in.
