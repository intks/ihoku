import 'vitest'
import type { AxeMatchers } from 'vitest-axe/matchers'

declare module 'vitest' {
  // Module augmentation requires empty interfaces that extend the matcher types.
  /* eslint-disable @typescript-eslint/no-empty-interface */
  interface Assertion extends AxeMatchers {}
  interface AsymmetricMatchersContaining extends AxeMatchers {}
  /* eslint-enable @typescript-eslint/no-empty-interface */
}
