import type { Encounter } from "@/types/encounter"

export const EMPTY_ENCOUNTER: Encounter = { participants: [], activeId: null, round: 1 }

export const INITIAL_ENCOUNTER: Encounter = {
    participants: [
        {
            id: "kael",
            name: "Каэл",
            initiative: 18,
            maxHp: 24,
            hp: 24,
            kind: "hero",
            modifier: 3,
            conditions: [],
        },
        {
            id: "mira",
            name: "Мира",
            initiative: 15,
            maxHp: 18,
            hp: 18,
            kind: "hero",
            modifier: 2,
            conditions: [],
        },
        {
            id: "scout",
            name: "Дозорный",
            initiative: 12,
            maxHp: 7,
            hp: 7,
            kind: "enemy",
            modifier: 2,
            conditions: [],
        },
    ],
    activeId: "kael",
    round: 1,
}
