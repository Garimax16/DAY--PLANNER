# Notes

**Overlapping blocks.** I let them overlap rather than blocking the drag or
auto-shoving other blocks, and instead flag conflicting blocks (red outline +
badge) with a live conflict count in the stats bar. Hard-blocking would mean
rejecting or rewriting gesture state mid-drag, which fights the "must feel
smooth" goal and doesn't match how people actually use calendars — double
booking is often intentional (e.g. a commute overlapping a call you might take
in the car). Auto-shoving is the most complex option for the least certain
payoff: it means guessing a direction and triggering cascading moves the user
didn't ask for. Flagging is non-blocking, keeps the drag/resize math
completely independent of overlap logic, and doubles as the required
live-updating stat. "Free time left" is computed via interval-union so
double-booked time isn't double-counted — it stays an honest number even when
blocks overlap.

**Keeping gestures smooth.** Everything during a drag/resize — position,
snapping, clamping — happens inside Reanimated worklets touching only shared
values; the store is written to once, at gesture end, via `runOnJS`. No
`setState` happens per frame. Snapping is applied continuously in the
worklet (not just on release), so the block visually sits on the grid while
you're still dragging it, which is what makes the snap feel responsive rather
than a jump-to-place. The trickiest part was that a block's own Pan gesture
sits inside a scrollable timeline; by default a gesture-handler Pan and a
ScrollView's native pan can both try to recognize the same touch, so a drag
can visibly fight the scroll. I sidestepped tuning gesture priority (hard to
get right without a lot of trial and error) by disabling the ScrollView for
the exact duration of any block gesture instead — simple, and it removes the
ambiguity outright.

**Happy with:** the tap-vs-drag handling on a block body. Rather than
inferring "was this a tap?" from how far a Pan gesture moved before release
(which has real edge cases around whether Pan's `onEnd` even fires for a
near-still touch), I race a strict `Tap` gesture against the `Pan` on the same
view. A still touch is claimed by Tap before Pan ever activates, so opening
the editor is reliable instead of heuristic.

**Would fix with more time:** very short (15-minute, the minimum) blocks are
visually tight — at the current scale they're ~20px tall, which is just
enough for a truncated title but not much slack around the resize handles.
I'd either make the timeline zoomable/pinch-to-zoom, or give short blocks a
dedicated compact layout (handles only appear via hitSlop, no visible grabber)
instead of reusing the same layout as longer blocks.

## Bonus features implemented

- **Haptic feedback**: a light impact fires whenever a drag/resize crosses
  into a new 15-minute slot (`src/hooks/useHapticFeedback.ts`).
- **Undo**: deleting a block shows an "Undo" snackbar for a few seconds.
  Scoped to delete only, since move/resize mistakes are already trivially
  self-correcting (just drag again) — delete is the one action that's
  actually hard to reverse without it.
