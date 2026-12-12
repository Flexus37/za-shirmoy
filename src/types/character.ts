export type CharacterKind = "hero" | "npc" | "enemy"

export interface CharacterDraft {
    name: string
    kind: CharacterKind
    description: string
    maxHp: number
    modifier: number
}

export interface Character extends CharacterDraft {
    id: string
}
