<script setup lang="ts">
import { ArrowUpRight } from "@lucide/vue"
import { ref } from "vue"

import { AppButton } from "@components/AppButton"
import { BaseDialog } from "@components/BaseDialog"

import { CONDITIONS, CONDITION_RULES } from "@constants/conditions"
import type { ConditionId } from "@constants/conditions"

import type { Participant } from "@/types/encounter"

const props = defineProps<{ participant: Participant }>()
const emit = defineEmits<{ apply: [conditions: ConditionId[]]; close: [] }>()
const selected = ref<ConditionId[]>([...props.participant.conditions])
</script>

<template>
    <BaseDialog title="Состояния" :subtitle="participant.name" wide @close="emit('close')">
        <form class="ConditionsDialog" @submit.prevent="emit('apply', selected)">
            <p class="ConditionsDialog__SelectionCount" role="status">
                Отмечено: {{ selected.length }}
            </p>
            <div class="ConditionsDialog__ScrollArea">
                <fieldset class="ConditionsDialog__List">
                    <legend class="VisuallyHidden">Состояния участника</legend>
                    <label
                        v-for="(condition, id) in CONDITIONS"
                        :key="id"
                        class="ConditionsDialog__Option"
                    >
                        <input
                            v-model="selected"
                            type="checkbox"
                            :value="id"
                            :aria-labelledby="'effect-title-' + id"
                            :aria-describedby="'effect-hint-' + id"
                        />
                        <span class="ConditionsDialog__OptionCopy">
                            <strong :id="'effect-title-' + id">{{ condition.label }}</strong>
                            <small :id="'effect-hint-' + id">{{ condition.hint }}</small>
                        </span>
                    </label>
                </fieldset>
            </div>
            <div class="Form__Actions ConditionsDialog__Footer">
                <AppButton tone="primary" type="submit">Применить</AppButton>
                <a
                    class="ConditionsDialog__RulesLink"
                    :href="CONDITION_RULES"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Правила D&D 5e <ArrowUpRight :size="15" aria-hidden="true" />
                </a>
            </div>
        </form>
    </BaseDialog>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *
@use "@styles/utils" as *

.ConditionsDialog
    display: grid
    gap: 12px

    &__SelectionCount
        color: $text-soft
        @include font-size(14px)

    &__ScrollArea
        max-height: min(52dvh, 368px)
        min-width: 0
        overflow-y: auto
        overscroll-behavior: contain
        padding: 3px 4px 4px
        scrollbar-gutter: stable

    &__List
        display: flex
        flex-direction: column
        gap: 7px
        min-width: 0
        margin: 0
        padding: 0
        border: 0

    &__Option
        display: grid
        grid-template-columns: auto minmax(0, 1fr)
        align-items: start
        gap: 12px
        padding: 10px 12px
        min-height: 44px
        border: 1px solid $divider
        border-radius: 9px
        background: $canvas
        cursor: pointer
        &:hover
            background: $raised-background
        &:has(input:checked)
            background: $raised-background
            border-color: $accent
        &:focus-within
            outline: 2px solid $accent-hover
            outline-offset: 1px
        input
            margin: 3px 0 0
        strong
            line-height: 1.25

    &__OptionCopy
        display: grid
        gap: 3px
        min-width: 0
        overflow-wrap: anywhere
        small
            color: $text-muted
            @include font-size(14px)
            line-height: 1.4

    &__Footer
        justify-content: space-between

    &__RulesLink
        display: inline-flex
        align-items: center
        gap: 4px
        color: $text-soft
        @include font-size(14px)
        text-underline-offset: .2em
</style>
