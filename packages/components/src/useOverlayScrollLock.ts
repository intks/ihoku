import { useContext, useEffect } from 'react'

import { acquireBodyScrollLock } from './utils/bodyScrollLock'
import { DialogContext } from './WebUiProvider'

const useOverlayScrollLock = (open: boolean) => {
  const dialogContext = useContext(DialogContext)
  const increaseDialogCount = dialogContext?.increaseDialogCount
  const decreaseDialogCount = dialogContext?.decreaseDialogCount

  useEffect(() => {
    if (!open) {
      return
    }

    if (increaseDialogCount && decreaseDialogCount) {
      increaseDialogCount()
      return () => {
        decreaseDialogCount()
      }
    }

    return acquireBodyScrollLock()
  }, [decreaseDialogCount, increaseDialogCount, open])
}

export default useOverlayScrollLock
