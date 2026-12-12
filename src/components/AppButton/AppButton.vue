<script setup lang="ts">
import { ref } from "vue"
import type { RouteLocationRaw } from "vue-router"

withDefaults(
    defineProps<{
        to?: RouteLocationRaw
        tone?: "primary" | "neutral" | "quiet" | "danger"
        type?: "button" | "submit"
        compact?: boolean
    }>(),
    { tone: "neutral", type: "button" }
)

const keyboardPressed = ref(false)
</script>

<template>
    <RouterLink
        v-if="to"
        :to="to"
        class="AppButton"
        :data-tone="tone"
        :class="{ 'AppButton--Compact': compact }"
    >
        <span class="AppButton__Content"><slot /></span>
    </RouterLink>
    <button
        v-else
        :type="type"
        class="AppButton"
        :data-tone="tone"
        :class="{ 'AppButton--Compact': compact, 'AppButton--KeyboardPressed': keyboardPressed }"
        @keydown.space.enter="keyboardPressed = true"
        @keyup.space.enter="keyboardPressed = false"
        @blur="keyboardPressed = false"
    >
        <span class="AppButton__Content"><slot /></span>
    </button>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *
@use "@styles/utils" as *

.AppButton
    --button-face: #{$raised-background}
    --button-hover: #{$hover-background}
    --button-border: #{$control-border}
    --button-depth: 2px
    --button-travel: 0px
    --button-edge: color-mix(in srgb, var(--button-face), #{$black} 36%)
    position: relative
    isolation: isolate
    display: inline-flex
    justify-content: center
    align-items: center
    min-height: 44px
    max-width: 100%
    border: 0
    border-radius: 9px
    padding: 8px 14px
    color: $text
    background: transparent
    font-weight: 750
    @include font-size(15px)
    line-height: 1.23
    text-align: center
    text-decoration: none

    &::before, &::after
        content: ""
        position: absolute
        z-index: -1
        border-radius: inherit
        pointer-events: none

    &::before
        inset: var(--button-depth) 0 0
        background: var(--button-edge)

    &::after
        inset: 0 0 var(--button-depth)
        border: 1px solid var(--button-border)
        background: var(--button-face)
        transform: translateY(var(--button-travel))
        transition: transform 110ms ease-out, background-color 100ms ease-out

    &:where(:not(:disabled, [aria-disabled="true"]))
        &:hover::after
            background: var(--button-hover)
        &:is(:active, .AppButton--KeyboardPressed)
            --button-travel: var(--button-depth)
            &::after
                background: color-mix(in srgb, var(--button-face), $black 10%)

    &__Content
        display: inline-flex
        flex-direction: var(--button-content-direction, row)
        justify-content: center
        align-items: center
        min-width: 0
        gap: var(--button-gap, 8px)
        transform: translateY(calc(var(--button-travel) - var(--button-depth) / 2))
        transition: transform 110ms ease-out

    &[data-tone="primary"]
        --button-face: #{$accent}
        --button-hover: #{$accent-hover}
        --button-border: transparent
        --button-depth: 4px
        color: $text-on-accent
        &:focus-visible
            outline-color: $accent-hover

    &[data-tone="quiet"]
        --button-face: transparent
        --button-border: transparent
        --button-depth: 0px
        --button-edge: transparent
        color: $text-soft
        &:where(:not(:disabled, [aria-disabled="true"])):is(:active, .AppButton--KeyboardPressed)::after
            background: $raised-background

    &[data-tone="danger"]
        --button-face: #{$danger-background}
        --button-border: #{$danger}
        color: $danger

    &--Compact
        min-width: 44px
        padding: 7px

    &:is(:disabled, [aria-disabled="true"])
        --button-depth: 0px
        opacity: .48
        cursor: default
</style>
