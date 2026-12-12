<script setup lang="ts">
import { Heart, Pencil, Tag, Trash2 } from "@lucide/vue"

import { AppButton } from "@components/AppButton"

import { CHARACTER_KINDS } from "@constants/characters"
import { CONDITIONS } from "@constants/conditions"

import type { Participant } from "@/types/encounter"

import { formatModifier } from "@utils/dice"

defineProps<{ participant: Participant; active: boolean }>()
const emit = defineEmits<{ action: [kind: "health" | "conditions" | "edit" | "remove"] }>()
</script>

<template>
    <li
        :id="'participant-' + participant.id"
        class="ParticipantRow"
        :class="{ 'ParticipantRow--Active': active }"
        :aria-current="active ? 'step' : undefined"
    >
        <span
            class="ParticipantRow__Initiative"
            :title="
                participant.die === undefined
                    ? 'Введено вручную'
                    : 'd20: ' + participant.die + ' ' + formatModifier(participant.modifier)
            "
        >
            <span class="VisuallyHidden">Инициатива </span>{{ participant.initiative }}
        </span>
        <div class="ParticipantRow__Identity">
            <strong>{{ participant.name }}</strong>
            <span class="ParticipantRow__Role"
                >{{ CHARACTER_KINDS[participant.kind]
                }}<span v-if="active" class="ParticipantRow__CurrentTurn">Сейчас ходит</span></span
            >
        </div>
        <button
            type="button"
            class="ParticipantRow__Health"
            :class="{ 'ParticipantRow__Health--Depleted': participant.hp === 0 }"
            :aria-label="
                'Изменить здоровье — ' +
                participant.name +
                ', ' +
                participant.hp +
                ' / ' +
                participant.maxHp +
                ' ОЗ'
            "
            @click="emit('action', 'health')"
        >
            <span class="ParticipantRow__HealthValue">
                <Heart :size="16" aria-hidden="true" /> {{ participant.hp }} /
                {{ participant.maxHp }} ОЗ
            </span>
            <progress :value="participant.hp" :max="participant.maxHp" aria-hidden="true" />
        </button>
        <div
            class="ParticipantRow__Conditions"
            :class="{ 'ParticipantRow__Conditions--HasTags': participant.conditions.length }"
        >
            <div v-if="participant.conditions.length" class="ParticipantRow__Tags">
                <span v-for="id in participant.conditions" :key="id" class="ParticipantRow__Tag">{{
                    CONDITIONS[id].label
                }}</span>
            </div>
            <AppButton
                compact
                tone="quiet"
                class="ParticipantRow__ConditionsButton"
                :aria-label="'Состояния — ' + participant.name"
                :title="participant.conditions.length ? 'Изменить состояния' : 'Отметить состояния'"
                @click="emit('action', 'conditions')"
            >
                <Tag :size="18" aria-hidden="true" />
                <span class="ParticipantRow__ConditionsLabel">Состояния</span>
            </AppButton>
        </div>
        <div class="ParticipantRow__Actions">
            <AppButton
                compact
                tone="quiet"
                :aria-label="'Редактировать — ' + participant.name"
                title="Редактировать"
                @click="emit('action', 'edit')"
            >
                <Pencil :size="18" aria-hidden="true" />
            </AppButton>
            <AppButton
                compact
                tone="quiet"
                :aria-label="'Удалить — ' + participant.name"
                title="Удалить"
                @click="emit('action', 'remove')"
            >
                <Trash2 :size="18" aria-hidden="true" />
            </AppButton>
        </div>
    </li>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *
@use "@styles/utils" as *

.ParticipantRow
    display: grid
    grid-column: 1 / -1
    grid-template-columns: subgrid
    align-items: center
    position: relative
    isolation: isolate
    min-height: 66px
    padding-block: 7px
    &::before
        content: ""
        position: absolute
        z-index: -1
        inset: 0 -13px
        border-top: 1px solid $divider

    &--Active::before
        background: $raised-background
        border-inline-start: 3px solid $accent

    &:last-child::before
        border-radius: 0 0 calc(var(--radius) - 1px) calc(var(--radius) - 1px)

    &__Initiative
        @include grid-center
        width: 39px
        min-height: 39px
        margin-inline: auto
        border: 1px solid $divider
        border-radius: 9px
        background: $navigation-background
        @include font-size(17px)
        font-variant-numeric: tabular-nums
        font-weight: 800
        .ParticipantRow--Active &
            color: $accent
            border-color: $accent

    &__Identity
        min-width: 0
        overflow-wrap: anywhere
        strong
            @include font-size(16px)

    &__Role
        display: flex
        flex-wrap: wrap
        gap: 0 7px
        color: $text-muted
        @include font-size(13px)

    &__CurrentTurn
        color: $accent

    &__Health
        display: grid
        gap: 4px
        align-content: center
        min-height: 44px
        padding: 4px 9px
        background: $canvas
        border: 1px solid $control-border
        border-radius: 8px
        color: $success
        @include font-size(13px)
        font-weight: 800
        font-variant-numeric: tabular-nums
        &:hover
            background: $hover-background
        &--Depleted
            color: $danger

    &__HealthValue
        display: flex
        align-items: center
        justify-content: center
        gap: 4px
        white-space: nowrap

    &__Health progress
        appearance: none
        display: block
        height: 3px
        width: 100%
        border: 0
        border-radius: 8px
        background: $divider
        overflow: hidden
        &::-webkit-progress-bar
            background: $divider
        &::-webkit-progress-value
            background: $success
        &::-moz-progress-bar
            background: $success

    &__Conditions, &__Tags
        display: flex
        align-items: center
        flex-wrap: wrap
        min-width: 0
        gap: 5px

    &__Conditions--HasTags
        gap: 3px 6px
        .ParticipantRow__Tags
            flex: 0 1 auto
        .ParticipantRow__ConditionsLabel
            display: none

    &__Tag
        max-width: 100%
        padding: 3px 7px
        border-radius: 6px
        background: $accent-background
        color: $accent
        @include font-size(13px)
        font-weight: 750
        overflow-wrap: anywhere

    &__Actions
        display: flex
        justify-content: flex-end

@container participants (width < 700px)
    .ParticipantRow
        row-gap: 2px
        padding-block: 8px
        &::before
            inset-inline: -10px
        &:first-child::before
            border-top: 0
            border-start-start-radius: calc(var(--radius) - 1px)
            border-start-end-radius: calc(var(--radius) - 1px)
    .ParticipantRow__Initiative
        width: 36px
    .ParticipantRow__Health
        justify-self: end
    .ParticipantRow__Health svg
        display: none
    .ParticipantRow__Conditions
        display: contents
    .ParticipantRow__ConditionsButton
        grid-column: 1 / 3
        grid-row: 2
        justify-self: start
    .ParticipantRow__Conditions--HasTags .ParticipantRow__ConditionsLabel
        display: inline
    .ParticipantRow__Tags
        grid-column: 1 / -1
        grid-row: 3
        padding-bottom: 2px
    .ParticipantRow__Actions
        grid-column: 3
        grid-row: 2
</style>
