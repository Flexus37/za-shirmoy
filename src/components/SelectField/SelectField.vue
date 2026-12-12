<script setup lang="ts" generic="Value extends string">
import { ChevronDown } from "@lucide/vue"

defineOptions({ inheritAttrs: false })
const model = defineModel<Value>({ required: true })
</script>

<template>
    <span class="SelectField">
        <select v-model="model" v-bind="$attrs">
            <slot />
        </select>
        <ChevronDown :size="17" aria-hidden="true" />
    </span>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *

.SelectField
    position: relative
    display: block
    min-width: 0

    select
        appearance: none
        min-height: 46px
        padding-inline-end: 41px

    svg
        position: absolute
        inset-inline-end: 14px
        inset-block-start: 50%
        transform: translateY(-50%)
        pointer-events: none
        color: $text-soft
</style>
