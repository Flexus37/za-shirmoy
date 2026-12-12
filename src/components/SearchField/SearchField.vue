<script setup lang="ts">
import { Search, X } from "@lucide/vue"
import { useTemplateRef } from "vue"

defineProps<{ label: string; placeholder?: string }>()
const query = defineModel<string>({ required: true })
const input = useTemplateRef<HTMLInputElement>("input")

const clear = () => {
    query.value = ""
    input.value?.focus()
}
</script>

<template>
    <div class="SearchField">
        <Search :size="20" aria-hidden="true" />
        <input
            ref="input"
            v-model="query"
            type="search"
            :aria-label="label"
            :placeholder="placeholder"
        />
        <button v-if="query" type="button" aria-label="Очистить поиск" @click="clear">
            <X :size="19" aria-hidden="true" />
        </button>
    </div>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *
@use "@styles/utils" as *

.SearchField
    display: flex
    align-items: center
    min-width: 0
    min-height: 46px
    gap: 10px
    padding-inline: 13px 4px
    border: 1px solid $control-border
    border-radius: 9px
    color: $text-muted
    background: $panel-background
    &:focus-within
        outline: 2px solid $accent
        outline-offset: 3px

    input
        padding-inline: 0
        border: 0
        outline: 0
        box-shadow: none
        background: transparent
        &::-webkit-search-cancel-button
            appearance: none

    button
        @include grid-center
        width: 44px
        height: 44px
        border: 0
        border-radius: 7px
        background: transparent
        color: $text-muted
        flex: 0 0 auto
        &:hover
            color: $text
            background: $hover-background
</style>
