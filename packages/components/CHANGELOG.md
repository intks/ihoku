# @intks/ihoku-components

## 1.0.0

### Major Changes

- 30d1e79: Require React 19 as a peer dependency and update hook ref types for `@types/react` 19.

### Minor Changes

- 335c987: Add Table, Accordion, Stepper, and ConfirmDialog with a `useConfirm` hook. `WebUiProvider` now includes `ConfirmProvider`.

### Patch Changes

- b923285: Fix overlay scroll locking so Dialog and Drawer restore the previous overflow on close or unmount, including concurrent locks. Add `disableCssBaseline` for host apps that already own global styles, and switch the default sans-serif stack to Inter.
- 2d43431: Fix ToggleButtonGroup scroll offset calculation and keep countdown timers in sync when the target date changes.
- 01a1a78: Add npm publish metadata, public package access, and tree-shakeable `sideEffects` flags.
