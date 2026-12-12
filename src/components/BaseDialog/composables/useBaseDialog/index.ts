import { onBeforeUnmount, onMounted, useId, useTemplateRef } from "vue"

import { MAIN_CONTENT_ID } from "@constants/navigation"

export const useBaseDialog = () => {
    const titleId = useId()
    const dialog = useTemplateRef<HTMLDialogElement>("dialog")
    let opener: HTMLElement | null = null

    onMounted(() => {
        opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
        dialog.value?.showModal()
    })

    onBeforeUnmount(() => {
        dialog.value?.close()
        const focusTarget = opener?.isConnected ? opener : document.getElementById(MAIN_CONTENT_ID)
        focusTarget?.focus({ preventScroll: true })
    })

    return { titleId }
}
