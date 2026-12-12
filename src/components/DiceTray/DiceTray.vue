<script setup lang="ts">
import { Dice5 } from "@lucide/vue"

import { AppButton } from "@components/AppButton"
import { BaseDialog } from "@components/BaseDialog"

import { DICE_SIDES, MAX_DICE, MAX_ROLL_MODIFIER } from "@constants/dice"

import { formatFormula } from "@utils/dice"

import { useDiceTray } from "./composables/useDiceTray"

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const { sides, count, modifier, history, pending, roll } = useDiceTray(() => props.open)
</script>

<template>
    <BaseDialog v-if="open" title="Кубики" @close="emit('close')">
        <form class="Form" @submit.prevent="roll">
            <fieldset class="DiceTray__DiceTypes">
                <legend class="VisuallyHidden">Тип кубика</legend>
                <AppButton
                    v-for="size in DICE_SIDES"
                    :key="size"
                    compact
                    :aria-pressed="sides === size"
                    @click="sides = size"
                >
                    d{{ size }}
                </AppButton>
            </fieldset>

            <div class="Form__Grid">
                <label class="Form__Field">
                    Количество
                    <input v-model.number="count" required type="number" :min="1" :max="MAX_DICE" />
                </label>
                <label class="Form__Field">
                    Модификатор
                    <input
                        v-model.number="modifier"
                        required
                        type="number"
                        :min="-MAX_ROLL_MODIFIER"
                        :max="MAX_ROLL_MODIFIER"
                    />
                </label>
            </div>

            <AppButton tone="primary" type="submit" :aria-disabled="pending">
                <Dice5 :size="20" aria-hidden="true" />Бросить
            </AppButton>

            <div class="DiceTray__Result" role="status" aria-atomic="true">
                <Dice5
                    :size="38"
                    :class="{ 'DiceTray__ResultIcon--Rolling': pending }"
                    aria-hidden="true"
                />
                <div v-if="history[0]">
                    <span>{{ formatFormula(history[0]) }}</span>
                    <strong>Итого {{ history[0].total }}</strong>
                    <span>Грани: {{ history[0].dice.join(", ") }}</span>
                </div>
                <span v-else>Результат броска появится здесь</span>
            </div>
        </form>

        <details v-if="history.length > 1" class="DiceTray__History">
            <summary>Предыдущие броски</summary>
            <ul>
                <li v-for="(entry, index) in history.slice(1)" :key="index">
                    <span>{{ formatFormula(entry) }}</span>
                    <b>{{ entry.total }}</b>
                </li>
            </ul>
        </details>
    </BaseDialog>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *
@use "@styles/utils" as *

.DiceTray
    &__DiceTypes
        min-width: 0
        display: grid
        grid-template-columns: repeat(4, minmax(0, 1fr))
        gap: 6px
        padding: 0
        margin: 0
        border: 0
        [aria-pressed="true"]
            color: $accent
            --button-border: #{$accent}
            --button-face: #{$accent-background}

    &__Result
        display: flex
        align-items: center
        gap: 13px
        min-width: 0
        min-height: 85px
        padding: 11px
        border: 1px solid $divider
        border-radius: 10px
        background: $navigation-background
        color: $text-muted
        @include font-size(14px)
        font-variant-numeric: tabular-nums
        overflow-wrap: anywhere
        svg
            color: $accent
        strong, span
            display: block
        strong
            color: $text
            @include font-size(24px)

    &__History
        margin-top: 14px
        color: $text-muted
        summary
            cursor: pointer
            padding-block: 5px
        ul
            list-style: none
            padding: 0
        li
            display: flex
            justify-content: space-between
            border-top: 1px solid $divider
            padding: 5px

    &__ResultIcon--Rolling
        animation: toss .38s ease-out

@keyframes toss
    40%
        transform: translateY(-7px) rotate(135deg) scale(1.12)
    80%
        transform: translateY(2px) rotate(325deg)
    100%
        transform: translateY(0) rotate(360deg)
</style>
