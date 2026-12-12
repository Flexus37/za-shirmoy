<script setup lang="ts">
import { Dice5 } from "@lucide/vue"

import { AppButton } from "@components/AppButton"
import { AppNavigation } from "@components/AppNavigation"
import { DiceTray } from "@components/DiceTray"

import { MAIN_CONTENT_ID } from "@constants/navigation"

import { useAppLayout } from "./composables/useAppLayout"

const { diceOpen, navigationExpanded, focusMainContent, revealFocusedControl } = useAppLayout()
</script>

<template>
    <a class="AppLayout__SkipLink" :href="`#${MAIN_CONTENT_ID}`" @click.prevent="focusMainContent"
        >К содержимому</a
    >
    <div class="AppLayout" :class="{ 'AppLayout--NavigationExpanded': navigationExpanded }">
        <AppNavigation v-model="navigationExpanded" @open-dice="diceOpen = true" />

        <div ref="diceDock" class="AppLayout__DiceDock">
            <AppButton
                class="AppLayout__DiceButton"
                tone="primary"
                aria-haspopup="dialog"
                @click="diceOpen = true"
            >
                <Dice5 :size="21" aria-hidden="true" />
                Кубики
            </AppButton>
        </div>

        <main
            :id="MAIN_CONTENT_ID"
            ref="mainContent"
            class="AppLayout__Content"
            tabindex="-1"
            @focusin="revealFocusedControl"
        >
            <RouterView />
        </main>
    </div>

    <DiceTray :open="diceOpen" @close="diceOpen = false" />
</template>

<style scoped lang="sass">
@use "@styles/adaptive"
@use "@styles/colors" as *

.AppLayout
    --navigation-width: 71px
    display: grid
    align-items: start
    grid-template-columns: var(--navigation-width) minmax(0, 1fr)
    gap: var(--gutter)
    padding-inline: var(--frame-inset) var(--gutter)

    &--NavigationExpanded
        --navigation-width: 212px

    &__Content
        max-width: var(--page-width)
        width: 100%
        justify-self: center
        min-width: 0
        padding-block: clamp(24px, 3.4vw, 45px) var(--bottom-clearance)
        outline: none

    &__DiceDock
        position: fixed
        inset-inline-end: var(--frame-inset)
        inset-block-end: var(--frame-inset)
        z-index: 3

    &__DiceButton
        min-height: 48px
        padding-inline: 16px
        white-space: nowrap

    &__SkipLink
        position: fixed
        z-index: 10
        inset-block-start: 10px
        inset-inline-start: 10px
        padding: 7px 13px
        background: $navigation-background
        border-radius: 8px
        transform: translateY(-200%)
        &:focus
            transform: none

    @include adaptive.below(tablet)
        display: block
        padding-inline: var(--gutter)

        &__DiceDock
            display: none

        &__Content
            margin-inline: auto
            padding-top: 16px
</style>
