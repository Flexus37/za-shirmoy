import { onScopeDispose, ref, watch } from "vue"

import {
    DICE_SIDES,
    HISTORY_LIMIT,
    MAX_DICE,
    MAX_ROLL_MODIFIER,
    ROLL_ANIMATION_MS,
} from "@constants/dice"
import type { DiceSides } from "@constants/dice"
import { DICE_STORAGE_KEY } from "@constants/storage"

import { rollDice } from "@utils/dice"
import type { DiceResult } from "@utils/dice"
import { readStoredJson, writeStoredJson } from "@utils/localStorage"

interface DiceSnapshot {
    sides: DiceSides
    count: number
    modifier: number
    history: DiceResult[]
}

const isIntegerInRange = (value: unknown, min: number, max: number): value is number =>
    typeof value === "number" && Number.isInteger(value) && value >= min && value <= max

const restoreDice = (): DiceSnapshot => {
    const saved = readStoredJson<DiceSnapshot>(DICE_STORAGE_KEY)
    return {
        sides: saved && DICE_SIDES.includes(saved.sides) ? saved.sides : 20,
        count: isIntegerInRange(saved?.count, 1, MAX_DICE) ? saved.count : 1,
        modifier: isIntegerInRange(saved?.modifier, -MAX_ROLL_MODIFIER, MAX_ROLL_MODIFIER)
            ? saved.modifier
            : 0,
        history: Array.isArray(saved?.history)
            ? saved.history
                  .filter(
                      (entry) =>
                          entry && DICE_SIDES.includes(entry.sides) && Array.isArray(entry.dice)
                  )
                  .slice(0, HISTORY_LIMIT)
            : [],
    }
}

export const useDiceTray = (open: () => boolean) => {
    let savedDice = restoreDice()
    const sides = ref(savedDice.sides)
    const count = ref<number | "">(savedDice.count)
    const modifier = ref<number | "">(savedDice.modifier)
    const history = ref(savedDice.history)
    const pending = ref(false)
    let animationTimer: ReturnType<typeof setTimeout> | undefined

    const stopAnimation = () => {
        clearTimeout(animationTimer)
        pending.value = false
    }

    const roll = () => {
        if (pending.value || count.value === "" || modifier.value === "") return
        const result = rollDice(sides.value, count.value, modifier.value)

        const finishRoll = () => {
            history.value = [result, ...history.value].slice(0, HISTORY_LIMIT)
            pending.value = false
        }

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) finishRoll()
        else {
            pending.value = true
            animationTimer = setTimeout(finishRoll, ROLL_ANIMATION_MS)
        }
    }

    watch(open, (isOpen) => {
        if (!isOpen) stopAnimation()
    })
    watch(
        [sides, count, modifier, history],
        ([sides, count, modifier, history]) => {
            savedDice = {
                sides,
                count: isIntegerInRange(count, 1, MAX_DICE) ? count : savedDice.count,
                modifier: isIntegerInRange(modifier, -MAX_ROLL_MODIFIER, MAX_ROLL_MODIFIER)
                    ? modifier
                    : savedDice.modifier,
                history,
            }
            writeStoredJson(DICE_STORAGE_KEY, savedDice)
        },
        { flush: "sync" }
    )
    onScopeDispose(stopAnimation)

    return { sides, count, modifier, history, pending, roll }
}
