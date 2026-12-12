import { INITIAL_CHARACTERS } from "@constants/characters"
import { CONDITIONS } from "@constants/conditions"
import { GAME_STORAGE_KEY, LEGACY_STORAGE_KEY } from "@constants/storage"

import type { Character } from "@/types/character"
import type { Encounter } from "@/types/encounter"

import { readStoredJson } from "@utils/localStorage"

interface GameSnapshot {
    encounter?: Encounter
    characters?: Character[]
}

interface LegacyGame extends GameSnapshot {
    scenes?: { id: string; status: string }[]
    battles?: Record<string, { live?: Encounter | null }>
}

const normalizeEncounter = (saved?: Encounter | null): Encounter | undefined => {
    if (!saved || !Array.isArray(saved.participants)) return

    const participants = saved.participants
        .filter((participant) => participant?.id)
        .map((participant) => {
            const original = INITIAL_CHARACTERS.find(({ id }) => id === participant.id)
            return {
                ...participant,
                kind: participant.kind ?? original?.kind ?? "npc",
                modifier: participant.modifier ?? original?.modifier ?? 0,
                conditions: Array.isArray(participant.conditions)
                    ? participant.conditions.filter((id) => Object.hasOwn(CONDITIONS, id))
                    : [],
            }
        })
    return {
        ...saved,
        participants,
        activeId: participants.some(({ id }) => id === saved.activeId)
            ? saved.activeId
            : (participants[0]?.id ?? null),
    }
}

export const restoreGame = (): GameSnapshot => {
    const current = readStoredJson<GameSnapshot>(GAME_STORAGE_KEY)
    if (current) {
        return { encounter: normalizeEncounter(current.encounter), characters: current.characters }
    }

    const historical = readStoredJson<{ state?: LegacyGame }>(LEGACY_STORAGE_KEY)?.state
    const activeScene = Array.isArray(historical?.scenes)
        ? historical.scenes.find((scene) => scene?.status === "active")
        : undefined
    const liveBattle = activeScene ? historical?.battles?.[activeScene.id]?.live : undefined
    return {
        encounter: normalizeEncounter(liveBattle ?? historical?.encounter),
        characters: historical?.characters,
    }
}
