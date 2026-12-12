<script setup lang="ts">
import { ArrowLeft, Gauge, Heart, Shield, Sword } from "@lucide/vue"

import { AppButton } from "@components/AppButton"
import { StatePanel } from "@components/StatePanel"

import { useCreaturePage } from "./composables/useCreaturePage"

import { formatChallenge, formatCreatureKind } from "./utils/format"

const { state, retry, back, addToInitiative } = useCreaturePage()
</script>

<template>
    <div class="PageStack">
        <AppButton class="CreaturePage__BackLink" :to="back" tone="quiet"
            ><ArrowLeft :size="18" aria-hidden="true" />К справочнику</AppButton
        >
        <StatePanel v-if="state.status === 'loading'" title="Загружаем существо" loading />
        <StatePanel
            v-else-if="state.status === 'error'"
            :title="state.notFound ? 'Существо не найдено' : 'Не удалось загрузить существо'"
            :detail="
                state.notFound
                    ? 'Проверьте название в справочнике.'
                    : 'Проверьте соединение и попробуйте ещё раз.'
            "
        >
            <AppButton v-if="!state.notFound" @click="retry">Повторить запрос</AppButton>
        </StatePanel>
        <template v-else>
            <header class="PageHeader">
                <div>
                    <h1>{{ state.data.name }}</h1>
                    <p>{{ formatCreatureKind(state.data) }}</p>
                </div>
                <AppButton tone="primary" @click="addToInitiative(state.data)"
                    ><Sword :size="20" aria-hidden="true" />Добавить в инициативу</AppButton
                >
            </header>
            <dl class="CreaturePage__Stats" aria-label="Характеристики">
                <div class="Panel">
                    <dt><Heart :size="20" aria-hidden="true" />Здоровье</dt>
                    <dd>{{ state.data.hit_points }} ОЗ</dd>
                </div>
                <div class="Panel">
                    <dt><Shield :size="20" aria-hidden="true" />Класс доспеха</dt>
                    <dd>
                        {{ state.data.armor_class.map(({ value }) => value).join(" / ") || "—" }}
                    </dd>
                </div>
                <div class="Panel">
                    <dt><Gauge :size="20" aria-hidden="true" />Опасность</dt>
                    <dd>{{ formatChallenge(state.data.challenge_rating) }}</dd>
                </div>
            </dl>
            <section v-if="state.data.actions?.length" class="Panel CreaturePage__Actions">
                <h2>Действия</h2>
                <ul>
                    <li v-for="(action, index) in state.data.actions" :key="index" lang="en">
                        <h3>{{ action.name }}</h3>
                        <p>{{ action.desc }}</p>
                    </li>
                </ul>
            </section>
        </template>
    </div>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *
@use "@styles/utils" as *

.CreaturePage
    &__BackLink
        justify-self: start
        margin-left: -10px

    &__Stats
        display: grid
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 192px), 1fr))
        gap: 10px
        > div
            padding: 13px 16px
        dt
            display: flex
            align-items: center
            gap: 6px
            color: $text-muted
        svg
            color: $accent
        dd
            font-weight: 800
            @include font-size(22px)
            margin-top: 4px

    &__Actions
        padding: 16px
        ul
            list-style: none
            padding: 0
        li
            border-top: 1px solid $divider
            padding-top: 10px
            margin-top: 10px
        p
            margin-top: 4px
            color: $text-muted
            overflow-wrap: anywhere
</style>
