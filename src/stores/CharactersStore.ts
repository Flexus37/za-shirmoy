import { defineStore } from "pinia"
import { ref } from "vue"

import { INITIAL_CHARACTERS } from "@constants/characters"

import type { Character } from "@/types/character"

export const CharactersStore = defineStore("ZaShirmoyCharactersStore", () => {
    const characters = ref<Character[]>(INITIAL_CHARACTERS)
    const setCharacters = (next: Character[]) => {
        characters.value = next
    }

    return { characters, setCharacters }
})
