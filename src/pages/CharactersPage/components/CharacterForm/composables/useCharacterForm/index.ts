import { reactive } from "vue"

import { EMPTY_CHARACTER } from "@constants/characters"

import { useNameField } from "@composables/useNameField"

import type { Character, CharacterDraft } from "@/types/character"

export const useCharacterForm = (
    character: Character | undefined,
    save: (character: CharacterDraft) => void
) => {
    const { name, kind, description, maxHp, modifier } = character ?? EMPTY_CHARACTER
    const draft = reactive({ name, kind, description, maxHp, modifier })
    const { hasNameError, validateName } = useNameField()

    const submit = () => {
        const name = validateName(draft.name)
        if (!name) return

        save({ ...draft, name, description: draft.description.trim() })
    }

    return { draft, hasNameError, submit }
}
