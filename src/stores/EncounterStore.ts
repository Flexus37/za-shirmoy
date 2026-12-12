import { defineStore } from "pinia"
import { ref } from "vue"

import { INITIAL_ENCOUNTER } from "@constants/encounter"

import type { Encounter } from "@/types/encounter"

export const EncounterStore = defineStore("ZaShirmoyEncounterStore", () => {
    const encounter = ref<Encounter>(INITIAL_ENCOUNTER)
    const setEncounter = (next: Encounter) => {
        encounter.value = next
    }

    return { encounter, setEncounter }
})
