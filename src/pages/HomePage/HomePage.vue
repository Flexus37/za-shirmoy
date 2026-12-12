<script setup lang="ts">
import { ArrowRight } from "@lucide/vue"

import valley from "@assets/valley.webp"

import { SECTIONS } from "@router/sections"

import { SECTION_DESCRIPTIONS } from "./constants"
</script>

<template>
    <div class="HomePage PageStack">
        <header class="HomePage__Hero">
            <img
                class="HomePage__Artwork"
                :src="valley"
                alt=""
                width="1500"
                height="1000"
                fetchpriority="high"
            />
            <div class="HomePage__Intro">
                <h1>За ширмой</h1>
                <p>Компаньон ведущего D&D 5e для подготовки и игры за столом.</p>
            </div>
        </header>

        <section aria-labelledby="home-sections">
            <h2 id="home-sections" class="HomePage__SectionTitle">Инструменты ведущего</h2>
            <ul class="HomePage__Sections">
                <li v-for="section in SECTIONS" :key="section.name">
                    <RouterLink class="HomePage__Card Panel" :to="{ name: section.name }">
                        <span class="HomePage__CardIcon">
                            <component :is="section.icon" :size="23" aria-hidden="true" />
                        </span>
                        <ArrowRight class="HomePage__CardArrow" :size="19" aria-hidden="true" />
                        <div class="HomePage__CardCopy">
                            <h3>{{ section.label }}</h3>
                            <p>{{ SECTION_DESCRIPTIONS[section.name] }}</p>
                        </div>
                    </RouterLink>
                </li>
            </ul>
        </section>
    </div>
</template>

<style scoped lang="sass">
@use "@styles/adaptive"
@use "@styles/colors" as *
@use "@styles/utils" as *

.HomePage
    container: home / inline-size

    &__Hero
        position: relative
        isolation: isolate
        display: grid
        align-items: end
        min-height: clamp(260px, 36vw, 430px)
        padding: clamp(22px, 5vw, 56px)
        border: 1px solid $divider
        border-radius: 20px
        background: $navigation-background

        &::after
            content: ""
            position: absolute
            inset: 0
            z-index: -1
            border-radius: inherit
            background: linear-gradient(90deg, $navigation-background, rgba($navigation-background, .74) 34%, transparent 76%), linear-gradient(0deg, rgba($navigation-background, .85), transparent 62%)

    &__Artwork
        position: absolute
        inset: 0
        z-index: -1
        width: 100%
        height: 100%
        border-radius: inherit
        object-fit: cover
        object-position: 70% 13%

    &__Intro
        max-width: 420px

        h1
            font-family: var(--serif)
            font-weight: 600
            @include fluid-font-size(35px, 5vw, 66px)
            letter-spacing: -.055em

        p
            max-width: 34ch
            margin-top: 12px
            color: $text-soft
            @include fluid-font-size(16px, 2vw, 20px)
            line-height: 1.45

    &__SectionTitle
        margin-bottom: 12px

    &__Sections
        display: grid
        grid-template-columns: repeat(3, minmax(0, 1fr))
        gap: 12px
        padding: 0
        list-style: none

    &__Card
        display: grid
        grid-template-columns: 1fr auto
        grid-template-rows: auto 1fr
        align-items: start
        gap: 14px
        height: 100%
        padding: clamp(14px, 2vw, 22px)
        text-decoration: none
        transition: border-color 130ms ease, background-color 130ms ease

        &:hover, &:focus-visible
            border-color: $accent
            background: $raised-background

    &__CardIcon
        @include grid-center
        width: 44px
        height: 44px
        border-radius: 10px
        color: $accent
        background: $accent-background

    &__CardArrow
        align-self: start
        color: $accent

    &__CardCopy
        grid-column: 1 / -1

        h3
            @include font-size(19px)

        p
            margin-top: 6px
            color: $text-muted
            @include font-size(15px)

    @include adaptive.below(phone)
        &__Hero
            min-height: 270px
            &::after
                background: linear-gradient(0deg, $navigation-background 6%, rgba($navigation-background, .72) 36%, transparent 75%)

        &__Artwork
            object-position: 83% center

    @container home (width < 620px)
        &__Sections
            grid-template-columns: 1fr

        &__Card
            grid-template-columns: auto minmax(0, 1fr) auto
            grid-template-rows: auto
            align-items: center
            gap: 12px

        &__CardCopy
            grid-area: 1 / 2

        &__CardArrow
            grid-area: 1 / 3
            align-self: center
</style>
