<script setup lang="ts">
import { Heart, Pencil, Shield, Sword, Trash2, UserRound, Zap } from "@lucide/vue"

import { AppButton } from "@components/AppButton"

import { CHARACTER_KINDS } from "@constants/characters"

import type { Character } from "@/types/character"

import { formatModifier } from "@utils/dice"

defineProps<{ character: Character }>()
const emit = defineEmits<{ add: []; edit: []; remove: [] }>()
const ROLE_ICONS = { hero: Shield, npc: UserRound, enemy: Sword }
</script>

<template>
    <li class="Panel CharacterCard" :data-kind="character.kind">
        <div class="CharacterCard__Identity">
            <span class="CharacterCard__RoleIcon">
                <component :is="ROLE_ICONS[character.kind]" :size="22" aria-hidden="true" />
            </span>
            <div>
                <span class="CharacterCard__Role">{{ CHARACTER_KINDS[character.kind] }}</span>
                <h2>{{ character.name }}</h2>
            </div>
        </div>

        <p v-if="character.description" class="CharacterCard__Description">
            {{ character.description }}
        </p>

        <dl class="CharacterCard__Stats">
            <div>
                <dt><Heart :size="16" aria-hidden="true" />Макс. ОЗ</dt>
                <dd>{{ character.maxHp }}</dd>
            </div>
            <div>
                <dt><Zap :size="16" aria-hidden="true" />Инициатива</dt>
                <dd class="CharacterCard__Initiative">{{ formatModifier(character.modifier) }}</dd>
            </div>
        </dl>

        <div class="CharacterCard__Actions">
            <AppButton @click="emit('add')"><Sword :size="18" aria-hidden="true" />В бой</AppButton>
            <div class="CharacterCard__ManageActions">
                <AppButton
                    tone="quiet"
                    compact
                    :aria-label="'Редактировать — ' + character.name"
                    title="Редактировать"
                    @click="emit('edit')"
                >
                    <Pencil :size="18" aria-hidden="true" />
                </AppButton>
                <AppButton
                    tone="quiet"
                    compact
                    :aria-label="'Удалить — ' + character.name"
                    title="Удалить"
                    @click="emit('remove')"
                >
                    <Trash2 :size="18" aria-hidden="true" />
                </AppButton>
            </div>
        </div>
    </li>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *
@use "@styles/utils" as *

.CharacterCard
    --role-color: #{$accent}
    --role-background: #{$accent-background}
    display: flex
    flex-direction: column
    gap: 14px
    padding: clamp(14px, 2vw, 18px)
    &[data-kind="npc"]
        --role-color: #{$text-soft}
        --role-background: #{$raised-background}
    &[data-kind="enemy"]
        --role-color: #{$danger}
        --role-background: #{$danger-background}

    &__Identity
        display: flex
        align-items: center
        gap: 11px
        min-width: 0
        > div
            min-width: 0
        h2
            margin-top: 2px
            @include font-size(19px)

    &__RoleIcon
        @include grid-center
        flex: 0 0 42px
        aspect-ratio: 1
        border-radius: 10px
        color: var(--role-color)
        background: var(--role-background)

    &__Role
        color: var(--role-color)
        @include font-size(13px)
        font-weight: 750

    &__Description
        display: -webkit-box
        overflow: hidden
        -webkit-box-orient: vertical
        -webkit-line-clamp: 3
        overflow-wrap: anywhere
        color: $text-muted
        @include font-size(15px)
        line-height: 1.5

    &__Stats
        display: grid
        grid-template-columns: repeat(2, minmax(0, 1fr))
        gap: 9px
        margin-top: auto
        > div
            min-width: 0
            padding: 9px 10px
            border-radius: 9px
            background: $navigation-background

        dt
            display: flex
            flex-wrap: wrap
            align-items: center
            gap: 3px 6px
            color: $text-muted
            @include font-size(13px)
            overflow-wrap: anywhere

        dd
            margin-top: 2px
            @include font-size(17px)
            font-weight: 800
            font-variant-numeric: tabular-nums

    &__Initiative
        color: $success

    &__Actions, &__ManageActions
        display: flex
        align-items: center

    &__Actions
        flex-wrap: wrap
        justify-content: space-between
        gap: 5px
        padding-top: 10px
        border-top: 1px solid $divider
</style>
