import type { DiceSides } from "@constants/dice"

export interface DiceResult {
    sides: DiceSides
    dice: number[]
    modifier: number
    total: number
}

export const rollDice = (sides: DiceSides, count: number, modifier: number): DiceResult => {
    const dice = Array.from({ length: count }, () => Math.floor(Math.random() * sides) + 1)
    return { sides, dice, modifier, total: dice.reduce((sum, value) => sum + value, modifier) }
}

export const formatModifier = (modifier: number) => {
    return modifier < 0 ? `− ${Math.abs(modifier)}` : `+ ${modifier}`
}

export const formatFormula = ({ sides, dice, modifier }: DiceResult) => {
    return `${dice.length}d${sides}${modifier ? ` ${formatModifier(modifier)}` : ""}`
}
