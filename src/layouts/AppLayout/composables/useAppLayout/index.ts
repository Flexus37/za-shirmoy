import { nextTick, ref, useTemplateRef, watch } from "vue"
import { useRoute } from "vue-router"

import { NAVIGATION_STORAGE_KEY } from "@constants/storage"

import { useGamePersistence } from "@composables/useGamePersistence"

import { readStoredJson, writeStoredJson } from "@utils/localStorage"

const FOCUS_CLEARANCE = 5

export const useAppLayout = () => {
    useGamePersistence()

    const route = useRoute()
    const mainContent = useTemplateRef<HTMLElement>("mainContent")
    const diceDock = useTemplateRef<HTMLElement>("diceDock")
    const diceOpen = ref(false)
    const navigationExpanded = ref(readStoredJson<boolean>(NAVIGATION_STORAGE_KEY) === true)

    const focusMainContent = () => mainContent.value?.focus()
    const revealFocusedControl = ({ target }: FocusEvent) => {
        if (
            !(target instanceof HTMLElement) ||
            target === mainContent.value ||
            !target.matches(":focus-visible")
        )
            return

        requestAnimationFrame(() => {
            if (document.activeElement !== target) return
            const dock = diceDock.value?.getBoundingClientRect()
            if (!dock?.width) return

            const { top, right, bottom, left } = target.getBoundingClientRect()
            if (
                right + FOCUS_CLEARANCE > dock.left &&
                left - FOCUS_CLEARANCE < dock.right &&
                bottom + FOCUS_CLEARANCE > dock.top &&
                top - FOCUS_CLEARANCE < dock.bottom
            ) {
                target.scrollIntoView({ block: "center" })
            }
        })
    }

    watch(
        () => route.path,
        async () => {
            diceOpen.value = false
            await nextTick()
            mainContent.value?.focus({ preventScroll: true })
        }
    )
    watch(navigationExpanded, (expanded) => writeStoredJson(NAVIGATION_STORAGE_KEY, expanded), {
        flush: "sync",
    })

    return { diceOpen, navigationExpanded, focusMainContent, revealFocusedControl }
}
