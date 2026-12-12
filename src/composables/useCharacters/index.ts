import { storeToRefs } from "pinia"

import { CharactersStore } from "@stores/CharactersStore"

import type { CharacterDraft } from "@/types/character"

export const useCharacters = () => {
    const charactersStore = CharactersStore()
    const { setCharacters } = charactersStore
    const { characters } = storeToRefs(charactersStore)

    const saveCharacter = (draft: CharacterDraft, id?: string) => {
        const character = { ...draft, id: id ?? crypto.randomUUID() }
        setCharacters(
            id
                ? characters.value.map((item) => (item.id === id ? character : item))
                : [...characters.value, character]
        )
    }

    const removeCharacter = (id: string) => {
        setCharacters(characters.value.filter((character) => character.id !== id))
    }

    return { characters, saveCharacter, removeCharacter }
}
