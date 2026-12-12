export const DICE_SIDES = [4, 6, 8, 10, 12, 20, 100] as const
export const MAX_DICE = 20
export const MAX_ROLL_MODIFIER = 99
export const ROLL_ANIMATION_MS = 380
export const HISTORY_LIMIT = 6

export type DiceSides = (typeof DICE_SIDES)[number]
