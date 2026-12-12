import type { ConditionId } from "@constants/conditions"

import type { CharacterKind } from "@/types/character"

export interface ParticipantDraft {
    name: string
    kind: CharacterKind
    maxHp: number
    modifier: number
    initiative: number
    die?: number
}

export type InitiativeEntry = Omit<ParticipantDraft, "initiative"> & { initiative?: number }

export interface Participant extends ParticipantDraft {
    id: string
    hp: number
    conditions: ConditionId[]
}

export interface Encounter {
    participants: Participant[]
    activeId: string | null
    round: number
}
