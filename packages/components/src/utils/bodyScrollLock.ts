interface BodyScrollLockSnapshot {
  bodyOverflow: string
  bodyPaddingRight: string
  htmlOverflow: string
}

let lockCount = 0
let snapshot: BodyScrollLockSnapshot | null = null

const canUseDom = () => typeof document !== 'undefined' && typeof window !== 'undefined'

const captureSnapshot = (): BodyScrollLockSnapshot => ({
  bodyOverflow: document.body.style.overflow,
  bodyPaddingRight: document.body.style.paddingRight,
  htmlOverflow: document.documentElement.style.overflow,
})

const restoreSnapshot = (previous: BodyScrollLockSnapshot) => {
  document.body.style.overflow = previous.bodyOverflow
  document.body.style.paddingRight = previous.bodyPaddingRight
  document.documentElement.style.overflow = previous.htmlOverflow
}

const applyScrollLock = () => {
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
  document.body.style.overflow = 'hidden'
  document.documentElement.style.overflow = 'hidden'

  if (scrollbarWidth <= 0) {
    return
  }

  const computedPaddingRight = Number.parseFloat(window.getComputedStyle(document.body).paddingRight) || 0
  document.body.style.paddingRight = `${computedPaddingRight + scrollbarWidth}px`
}

export const acquireBodyScrollLock = () => {
  if (!canUseDom()) {
    return () => undefined
  }

  if (lockCount === 0) {
    snapshot = captureSnapshot()
    applyScrollLock()
  }

  lockCount += 1
  let released = false

  return () => {
    if (released || !canUseDom()) {
      return
    }

    released = true
    lockCount = Math.max(0, lockCount - 1)

    if (lockCount > 0 || !snapshot) {
      return
    }

    restoreSnapshot(snapshot)
    snapshot = null
  }
}
