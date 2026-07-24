# NOTES

## 1. Overlapping Blocks

I decided to allow blocks to overlap instead of preventing it. When two blocks overlap, I show a red border and a "Conflict" badge so the user knows there is a conflict.

I chose this because users sometimes intentionally schedule overlapping events. It also keeps the drag experience smooth, since I don't have to stop the drag or automatically move other blocks.

---

## 2. Keeping Gestures Smooth

I used React Native Reanimated so all drag and resize calculations happen on the UI thread. During dragging, only the block position is updated, and the app updates the main data only when the user releases the block.

I also temporarily disable scrolling while dragging a block so the timeline doesn't scroll and drag at the same time.

---

## 3. One Thing I'm Happy With

I'm happy with the tap vs drag behavior**. A simple tap opens the edit sheet, while dragging moves the block. Using separate Tap and Pan gestures makes this reliable and gives a better user experience.

---

## 4. One Thing I'd Improve

If I had more time, I would improve the UI for 15-minute blocks. Since they are very small, the resize handles are difficult to use. I would either add zoom support or design a special layout for small blocks to make editing easier.
