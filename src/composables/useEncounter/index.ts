import { storeToRefs } from "pinia"
import { computed } from "vue"

import type { ConditionId } from "@constants/conditions"
import { EMPTY_ENCOUNTER, INITIAL_ENCOUNTER } from "@constants/encounter"

import { EncounterStore } from "@stores/EncounterStore"

import type { InitiativeEntry, Participant, ParticipantDraft } from "@/types/encounter"

import { rollDice } from "@utils/dice"
import {
    advanceTurn,
    changeHp,
    removeParticipant,
    rewindTurn,
    sortParticipants,
} from "@utils/encounter"

export const useEncounter = () => {
    const encounterStore = EncounterStore()
    const { setEncounter } = encounterStore
    const { encounter } = storeToRefs(encounterStore)

    const orderedParticipants = computed(() => sortParticipants(encounter.value.participants))
    const activeIndex = computed(() =>
        orderedParticipants.value.findIndex(({ id }) => id === encounter.value.activeId)
    )
    const activeParticipant = computed(() => orderedParticipants.value[activeIndex.value])
    const nextParticipant = computed(() => {
        const { length } = orderedParticipants.value
        return length > 1 ? orderedParticipants.value[(activeIndex.value + 1) % length] : undefined
    })
    const canRewind = computed(() => activeIndex.value > 0 || encounter.value.round > 1)

    const updateParticipant = (id: string, update: (participant: Participant) => Participant) => {
        const { participants } = encounter.value
        setEncounter({
            ...encounter.value,
            participants: participants.map((participant) =>
                participant.id === id ? update(participant) : participant
            ),
        })
    }

    const addParticipant = (draft: InitiativeEntry) => {
        let initiative = draft.initiative
        let die: number | undefined
        if (initiative === undefined) {
            const roll = rollDice(20, 1, draft.modifier)
            initiative = roll.total
            die = roll.dice[0]
        }

        const participant: Participant = {
            ...draft,
            initiative,
            die,
            id: crypto.randomUUID(),
            hp: draft.maxHp,
            conditions: [],
        }
        setEncounter({
            ...encounter.value,
            participants: [...encounter.value.participants, participant],
            activeId: encounter.value.activeId ?? participant.id,
        })
    }

    const editParticipant = (id: string, draft: ParticipantDraft) => {
        updateParticipant(id, (participant) => ({
            ...participant,
            ...draft,
            hp: Math.min(participant.hp, draft.maxHp),
            die:
                draft.initiative === participant.initiative &&
                draft.modifier === participant.modifier
                    ? participant.die
                    : undefined,
        }))
    }

    return {
        encounter,
        orderedParticipants,
        activeParticipant,
        nextParticipant,
        canRewind,
        addParticipant,
        editParticipant,
        changeParticipantHealth: (id: string, amount: number) =>
            updateParticipant(id, (participant) => changeHp(participant, amount)),
        setParticipantConditions: (id: string, conditions: ConditionId[]) =>
            updateParticipant(id, (participant) => ({ ...participant, conditions })),
        deleteParticipant: (id: string) => setEncounter(removeParticipant(encounter.value, id)),
        advance: () => setEncounter(advanceTurn(encounter.value)),
        rewind: () => setEncounter(rewindTurn(encounter.value)),
        resetEncounter: () => setEncounter(EMPTY_ENCOUNTER),
        loadDemoEncounter: () => setEncounter(INITIAL_ENCOUNTER),
    }
}
