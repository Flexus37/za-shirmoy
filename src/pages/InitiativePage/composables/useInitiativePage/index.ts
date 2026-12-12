import { nextTick, ref } from "vue"

import type { ConditionId } from "@constants/conditions"

import { useEncounter } from "@composables/useEncounter"

import type { InitiativeEntry, Participant } from "@/types/encounter"

const ACTIVE_ROW_OFFSET = 8

type InitiativeDialog =
    | { kind: "add" | "reset" }
    | { kind: "edit" | "health" | "conditions" | "remove"; participant: Participant }

export const useInitiativePage = () => {
    const {
        encounter,
        orderedParticipants,
        activeParticipant,
        nextParticipant,
        canRewind,
        addParticipant,
        editParticipant,
        changeParticipantHealth,
        setParticipantConditions,
        deleteParticipant,
        advance,
        rewind,
        resetEncounter,
        loadDemoEncounter,
    } = useEncounter()

    const dialog = ref<InitiativeDialog | null>(null)

    const closeDialog = () => {
        dialog.value = null
    }

    const stepTurn = async (direction: "advance" | "rewind") => {
        if (direction === "advance") advance()
        else rewind()
        await nextTick()

        const id = activeParticipant.value?.id
        if (!id) return

        const row = document.getElementById(`participant-${id}`)
        const turnSummary = document.getElementById("turn-summary")
        if (!row || !turnSummary) return

        const bounds = row.getBoundingClientRect()
        const top = Math.max(
            ACTIVE_ROW_OFFSET,
            turnSummary.getBoundingClientRect().bottom + ACTIVE_ROW_OFFSET
        )
        const bottomClearance =
            Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom) || 0
        if (bounds.top < top || bounds.bottom > window.innerHeight - bottomClearance) {
            window.scrollBy({ top: bounds.top - top })
        }
    }

    const saveParticipant = (draft: InitiativeEntry) => {
        const currentDialog = dialog.value
        if (currentDialog?.kind === "edit" && draft.initiative !== undefined) {
            editParticipant(currentDialog.participant.id, {
                ...draft,
                initiative: draft.initiative,
            })
        } else if (currentDialog?.kind === "add") {
            addParticipant(draft)
        }
        closeDialog()
    }

    const applyHealth = (amount: number) => {
        if (dialog.value?.kind === "health")
            changeParticipantHealth(dialog.value.participant.id, amount)
        closeDialog()
    }

    const applyConditions = (selected: ConditionId[]) => {
        if (dialog.value?.kind === "conditions")
            setParticipantConditions(dialog.value.participant.id, selected)
        closeDialog()
    }

    const confirmRemoval = () => {
        if (dialog.value?.kind === "remove") deleteParticipant(dialog.value.participant.id)
        if (dialog.value?.kind === "reset") resetEncounter()
        closeDialog()
    }

    return {
        encounter,
        activeParticipant,
        nextParticipant,
        orderedParticipants,
        canRewind,
        dialog,
        closeDialog,
        stepTurn,
        loadDemoEncounter,
        saveParticipant,
        applyHealth,
        applyConditions,
        confirmRemoval,
    }
}
