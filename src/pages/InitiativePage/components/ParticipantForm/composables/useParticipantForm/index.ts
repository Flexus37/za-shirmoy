import { reactive, ref } from "vue"

import { EMPTY_CHARACTER } from "@constants/characters"

import { useCharacters } from "@composables/useCharacters"
import { useNameField } from "@composables/useNameField"

import type { InitiativeEntry, Participant } from "@/types/encounter"

export const useParticipantForm = (
    initial: Participant | undefined,
    save: (participant: InitiativeEntry) => void
) => {
    const { characters } = useCharacters()
    const { hasNameError, validateName } = useNameField()
    const { name, kind, maxHp, modifier } = initial ?? EMPTY_CHARACTER
    const draft = reactive({ name, kind, maxHp, modifier })
    const initiative = ref<number | "">(initial?.initiative ?? "")
    const templateId = ref("")
    const isEditing = Boolean(initial)

    const applyTemplate = () => {
        const { name, kind, maxHp, modifier } =
            characters.value.find(({ id }) => id === templateId.value) ?? EMPTY_CHARACTER
        Object.assign(draft, { name, kind, maxHp, modifier })
    }

    const submit = () => {
        const name = validateName(draft.name)
        if (!name) return

        save({ ...draft, name, initiative: initiative.value === "" ? undefined : initiative.value })
    }

    return {
        characters,
        hasNameError,
        draft,
        initiative,
        templateId,
        isEditing,
        applyTemplate,
        submit,
    }
}
