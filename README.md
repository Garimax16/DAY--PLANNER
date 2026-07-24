# Day Planner

A single-screen, touch-driven day planner for React Native. Tap the timeline to
create a block, drag it to move it, drag its top/bottom edge to resize it —
everything snaps to 15-minute increments and is saved locally.

## Requirements

- Node ≥ 18, Yarn
- Xcode + CocoaPods (for iOS)
- Android Studio / Android SDK + a configured emulator, or a physical device
  (for Android)

## Getting started

```bash
yarn install

# iOS only
cd ios && pod install && cd ..
```

Run it:

```bash
yarn ios       # or: yarn android
```

`yarn start` runs the Metro bundler on its own if you want to attach it to an
already-built app.

## Using the app

- **Create**: tap any empty spot on the timeline. A new hour-long block is
  created and its title editor opens immediately.
- **Move**: drag anywhere on a block's body.
- **Resize**: drag the thin handle at the very top or bottom edge of a block.
- **Edit / delete**: tap a block to reopen its editor; the sheet has a title
  field and a Delete button. Deleting shows an "Undo" snackbar for a few
  seconds.
- All of the above snap to the nearest 15 minutes, and the stats bar at the
  top (booked time / free time / conflicts) updates live as you go.

## Project layout

```
src/
  modules/dayPlanner/     # everything specific to this one feature/screen
    DayPlannerScreen.tsx  # top-level orchestration
    store/                # zustand store, persisted to AsyncStorage
    utils/                # pure time-math and overlap/conflict logic
    components/           # Timeline, TimeBlock, SummaryBar, editor sheet, etc.
  hooks/                  # small reusable hooks (haptics)
  constants/              # colors/spacing tokens
```

There's no `src/navigation`, `src/api`, `src/services`, or multi-slice store
here — this app is one screen with one local data domain, so the structure
stays flat on purpose rather than mirroring a larger multi-screen app's
scaffolding.

## Testing

```bash
yarn test
```

Runs the default RN smoke test (renders the app tree without crashing).
Reanimated, gesture-handler, and AsyncStorage are mocked in `jest.setup.js`.

See `NOTES.md` for the reasoning behind the overlap behavior, smoothness
approach, and known trade-offs.
