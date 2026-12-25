---
"@intks/ihoku-hooks": patch
"@intks/ihoku-components": patch
---

Fix overlay scroll locking so Dialog and Drawer restore the previous overflow on close or unmount, including concurrent locks. Add `disableCssBaseline` for host apps that already own global styles, and switch the default sans-serif stack to Inter.
