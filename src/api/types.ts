export interface CreatureSummary {
    index: string
    name: string
}

export interface Creature extends CreatureSummary {
    type: string
    size: string
    dexterity?: number
    hit_points: number
    armor_class: { value: number }[]
    challenge_rating: number
    actions?: { name: string; desc: string }[]
}
