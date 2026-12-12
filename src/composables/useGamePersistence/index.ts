import { storeToRefs } from "pinia"
import { watch } from "vue"

import { GAME_STORAGE_KEY } from "@constants/storage"

import { CharactersStore } from "@stores/CharactersStore"
import { EncounterStore } from "@stores/EncounterStore"

import { writeStoredJson } from "@utils/localStorage"
import { restoreGame } from "@utils/restoreGame"

export const useGamePersistence = () => {
    const encounterStore = EncounterStore()
    const charactersStore = CharactersStore()
    const { setEncounter } = encounterStore
    const { setCharacters } = charactersStore
    const { encounter } = storeToRefs(encounterStore)
    const { characters } = storeToRefs(charactersStore)

    const savedGame = restoreGame()
    if (savedGame.encounter) setEncounter(savedGame.encounter)
    if (Array.isArray(savedGame.characters)) setCharacters(savedGame.characters)

    watch(
        [encounter, characters],
        ([encounter, characters]) => {
            writeStoredJson(GAME_STORAGE_KEY, { encounter, characters })
        },
        { flush: "sync" }
    )
}
