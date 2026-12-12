<script setup lang="ts">
import { ArrowUpRight, LibraryBig, ChevronRight, Search } from "@lucide/vue"

import { API_DOCS } from "@api/bestiary"

import { AppButton } from "@components/AppButton"
import { SearchField } from "@components/SearchField"
import { StatePanel } from "@components/StatePanel"

import { useReferencePage } from "./composables/useReferencePage"

const { query, state, retry, matches, rows, more } = useReferencePage()
</script>

<template>
    <div class="PageStack">
        <header class="PageHeader">
            <div>
                <h1>Справочник</h1>
                <p>Существа из базовых правил D&D 5e.</p>
            </div>
            <a
                class="ReferencePage__ApiLink"
                :href="API_DOCS"
                target="_blank"
                rel="noopener noreferrer"
            >
                D&D 5e SRD API <ArrowUpRight :size="15" aria-hidden="true" />
            </a>
        </header>

        <StatePanel v-if="state.status === 'loading'" title="Загружаем справочник" loading />
        <StatePanel
            v-else-if="state.status === 'error'"
            title="Справочник недоступен"
            detail="Проверьте соединение и попробуйте ещё раз."
        >
            <AppButton @click="retry">Повторить запрос</AppButton>
        </StatePanel>
        <StatePanel
            v-else-if="!state.data.length"
            title="Список существ пуст"
            detail="API вернул пустой список."
        >
            <template #icon><LibraryBig :size="25" aria-hidden="true" /></template>
            <AppButton @click="retry">Повторить запрос</AppButton>
        </StatePanel>
        <template v-else>
            <div class="ReferencePage__Search">
                <SearchField
                    v-model="query"
                    label="Название на английском"
                    placeholder="Например, Goblin"
                />
                <p class="Form__Hint" role="status">Найдено: {{ matches.length }}</p>
            </div>
            <ul v-if="rows.length" class="Panel ReferencePage__Results" aria-label="Существа">
                <li v-for="entry in rows" :key="entry.index">
                    <RouterLink
                        :to="{
                            name: 'creature',
                            params: { id: entry.index },
                            query: query ? { q: query } : {},
                        }"
                    >
                        {{ entry.name }} <ChevronRight :size="18" aria-hidden="true" />
                    </RouterLink>
                </li>
            </ul>
            <StatePanel
                v-else
                title="Существа не найдены"
                detail="Попробуйте поиск по английскому названию."
            >
                <template #icon><Search :size="25" aria-hidden="true" /></template>
                <AppButton @click="query = ''">Очистить поиск</AppButton>
            </StatePanel>
            <AppButton
                v-if="rows.length < matches.length"
                class="ReferencePage__MoreButton"
                @click="more"
                >Показать ещё</AppButton
            >
        </template>
    </div>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *
@use "@styles/utils" as *

.ReferencePage
    &__ApiLink, &__Search
        display: flex
        align-items: center
        gap: 7px 16px

    &__ApiLink
        color: $text-soft
        @include font-size(14px)
        min-height: 44px
        text-underline-offset: .25em

    &__Search
        flex-wrap: wrap
        > :first-child
            flex: 0 1 432px

    &__Results
        padding: 0
        list-style: none
        li + li
            border-top: 1px solid $divider
        a
            display: flex
            align-items: center
            justify-content: space-between
            gap: 10px
            min-height: 48px
            padding: 9px 16px
            border-radius: 6px
            overflow-wrap: anywhere
            font-weight: 750
            text-decoration: none
            &:hover
                background: $raised-background
            svg
                color: $text-muted

    &__MoreButton
        justify-self: start
</style>
