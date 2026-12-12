<script setup lang="ts">
import { Dice5, PanelLeftClose, PanelLeftOpen } from "@lucide/vue"
import { useRoute } from "vue-router"

import { AppButton } from "@components/AppButton"

import { SECTIONS } from "@router/sections"

const expanded = defineModel<boolean>({ required: true })
const emit = defineEmits<{ openDice: [] }>()
const route = useRoute()
</script>

<template>
    <aside class="AppNavigation" :class="{ 'AppNavigation--Expanded': expanded }">
        <RouterLink
            class="AppNavigation__Brand"
            :to="{ name: 'home' }"
            aria-label="За ширмой — главная"
            title="Главная"
        >
            <span class="AppNavigation__Mark"><Dice5 :size="24" aria-hidden="true" /></span>
            <span class="AppNavigation__BrandText">За ширмой</span>
        </RouterLink>

        <nav id="navigation-links" class="AppNavigation__Links" aria-label="Основная навигация">
            <RouterLink
                v-for="section in SECTIONS"
                :key="section.name"
                :to="{ name: section.name }"
                class="AppNavigation__Link"
                :aria-current="route.meta.section === section.name ? 'page' : undefined"
                :aria-label="section.label"
                :title="!expanded ? section.label : undefined"
            >
                <component :is="section.icon" :size="22" aria-hidden="true" />
                <span class="AppNavigation__Label">{{ section.label }}</span>
            </RouterLink>
            <AppButton
                class="AppNavigation__DiceButton"
                tone="primary"
                aria-haspopup="dialog"
                @click="emit('openDice')"
            >
                <Dice5 :size="22" aria-hidden="true" />
                <span>Кубики</span>
            </AppButton>
        </nav>

        <button
            class="AppNavigation__Toggle"
            type="button"
            :aria-label="expanded ? 'Свернуть навигацию' : 'Развернуть навигацию'"
            :aria-expanded="expanded"
            aria-controls="navigation-links"
            :title="expanded ? 'Свернуть навигацию' : 'Развернуть навигацию'"
            @click="expanded = !expanded"
        >
            <PanelLeftClose v-if="expanded" :size="20" aria-hidden="true" />
            <PanelLeftOpen v-else :size="20" aria-hidden="true" />
            <span class="AppNavigation__Label">Свернуть</span>
        </button>
    </aside>
</template>

<style scoped lang="sass">
@use "@styles/adaptive"
@use "@styles/colors" as *
@use "@styles/utils" as *

.AppNavigation
    position: sticky
    top: var(--frame-inset)
    height: calc(100dvh - 2 * var(--frame-inset))
    display: flex
    flex-direction: column
    gap: 19px
    margin-block: var(--frame-inset)
    padding: 9px
    border: 1px solid $divider
    border-radius: 16px
    background: $navigation-background

    &__Links
        display: grid
        gap: 7px

    &__Brand, &__Link, &__Toggle
        display: flex
        align-items: center
        min-width: 0
        gap: 10px
        min-height: 46px
        border-radius: 10px
        white-space: nowrap
        text-decoration: none

    &__Brand
        color: $text
        font-family: var(--serif)
        @include font-size(17px)
        &:hover .AppNavigation__Mark, &[aria-current="page"] .AppNavigation__Mark
            box-shadow: inset 0 0 0 1px $accent

    &__Mark
        @include grid-center
        flex: 0 0 40px
        height: 40px
        color: $accent
        background: $accent-background
        border-radius: 11px

    &__Link, &__Toggle
        padding: 8px 10px
        color: $text-soft
        border: 1px solid transparent
        background: transparent
        @include font-size(15px)
        font-weight: 750
        &:hover
            color: $text
            background: $raised-background

    &__Link[aria-current="page"]
        color: $accent
        border-color: $accent
        background: $raised-background
        &:focus-visible
            outline-color: $accent-hover

    &__Toggle
        margin-top: auto
        border-color: $divider
        min-width: 44px

    &__DiceButton
        display: none

    @include adaptive.from(tablet)
        &:not(.AppNavigation--Expanded)
            .AppNavigation__BrandText, .AppNavigation__Label
                display: none
            .AppNavigation__Brand, .AppNavigation__Link, .AppNavigation__Toggle
                justify-content: center
                padding-inline: 0

        &--Expanded &__Brand
            padding-inline: 4px

        @media (height < 330px)
            min-height: 256px

    @include adaptive.below(tablet)
        position: static
        display: block
        height: auto
        margin: 0
        padding: max(8px, env(safe-area-inset-top)) 0 0
        border: 0
        background: transparent

        &__Brand
            width: fit-content
            min-height: 44px
            padding-inline-end: 8px

        &__Mark
            flex-basis: 34px
            height: 34px
            svg
                width: 20px
                height: 20px

        &__Toggle
            display: none

        &__Links
            position: fixed
            inset: auto 0 0
            height: var(--mobile-nav)
            z-index: 3
            grid-template-columns: repeat(4, minmax(0, 1fr))
            align-items: start
            gap: 4px
            padding: 5px max(7px, env(safe-area-inset-right)) env(safe-area-inset-bottom) max(7px, env(safe-area-inset-left))
            border-top: 1px solid $divider
            background: $navigation-background

        &__Link, &__DiceButton
            min-height: 50px
            padding: 3px 0
            @include fluid-font-size(11px, 1.85vw, 13px)

        &__Link
            flex-direction: column
            justify-content: center
            gap: 2px

        &__DiceButton
            --button-content-direction: column
            --button-gap: 2px
            display: flex
            border-radius: 10px
</style>
