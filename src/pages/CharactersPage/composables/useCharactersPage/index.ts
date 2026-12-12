import { computed, ref } from "vue"

import { useCharacters } from "@composables/useCharacters"
import { useEncounter } from "@composables/useEncounter"

import type { Character, CharacterDraft, CharacterKind } from "@/types/character"

type CharacterDialog = { kind: "new" } | { kind: "edit" | "remove"; character: Character }

const normalizeSearchText = (text: string) => text.trim().toLowerCase().replaceAll("ё", "е")

export const useCharactersPage = () => {
    const { characters, saveCharacter, removeCharacter } = useCharacters()
    const { addParticipant } = useEncounter()
    const dialog = ref<CharacterDialog | null>(null)
    const searchQuery = ref("")
    const selectedRole = ref<CharacterKind | "">("")
    const addedCharacterName = ref("")

    const filteredCharacters = computed(() => {
        const query = normalizeSearchText(searchQuery.value)
        return characters.value.filter(
            ({ kind, name }) =>
                (!selectedRole.value || kind === selectedRole.value) &&
                normalizeSearchText(name).includes(query)
        )
    })

    const closeDialog = () => {
        dialog.value = null
    }

    const saveFromDialog = (draft: CharacterDraft) => {
        const characterId = dialog.value?.kind === "edit" ? dialog.value.character.id : undefined
        saveCharacter(draft, characterId)
        closeDialog()
    }

    const confirmRemoval = () => {
        if (dialog.value?.kind === "remove") removeCharacter(dialog.value.character.id)
        closeDialog()
    }

    const addToInitiative = ({ name, kind, maxHp, modifier }: Character) => {
        addParticipant({ name, kind, maxHp, modifier })
        addedCharacterName.value = name
    }

    const clearFilters = () => {
        selectedRole.value = ""
        searchQuery.value = ""
    }

    return {
        characters,
        dialog,
        searchQuery,
        selectedRole,
        filteredCharacters,
        addedCharacterName,
        closeDialog,
        saveFromDialog,
        confirmRemoval,
        addToInitiative,
        clearFilters,
    }
}
