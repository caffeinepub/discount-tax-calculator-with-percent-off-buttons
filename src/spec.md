# Specification

## Summary
**Goal:** Build a single-screen discount + tax calculator where a user enters an original price, selects a percent-off button, and sees discounted subtotal, tax, and final total.

**Planned changes:**
- Add an "Original price" decimal input with clear English validation for empty/invalid values.
- Add 10 discount buttons labeled exactly: "10% off", "20% off", "30% off", "40% off", "50% off", "60% off", "70% off", "80% off", "90% off", "95% off" (keyboard-focusable with visible focus and a selected state).
- Add a "Tax rate (%)" input with a default of 0% and incorporate it into calculations.
- On discount selection, compute and display: selected discount, discounted subtotal, tax amount, and final total; update immediately when discount or tax rate changes.
- Apply a consistent visual theme (colors/typography/spacing/button states) that is not primarily blue/purple.

**User-visible outcome:** The user can enter an item’s original price, optionally enter a tax rate, tap any percent-off button, and instantly see the discounted subtotal, tax amount, and final total on the same screen.
