<script setup lang="ts">
import { LoaderCircle, Info } from "@lucide/vue"

defineProps<{ title: string; detail?: string; loading?: boolean }>()
</script>

<template>
    <section class="Panel StatePanel" :aria-busy="loading || undefined">
        <span class="StatePanel__Icon">
            <LoaderCircle
                v-if="loading"
                :size="26"
                class="StatePanel__Spinner"
                aria-hidden="true"
            />
            <slot v-else name="icon"><Info :size="26" aria-hidden="true" /></slot>
        </span>
        <div>
            <h2>{{ title }}</h2>
            <p v-if="detail">{{ detail }}</p>
            <div v-if="$slots.default" class="Form__Actions"><slot /></div>
        </div>
    </section>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *
@use "@styles/utils" as *

.StatePanel
    display: flex
    flex-wrap: wrap
    align-items: flex-start
    gap: 14px
    padding: clamp(16px, 3vw, 26px)
    color: $text-muted
    h2
        color: $text
    p
        margin-top: 7px
    .Form__Actions
        margin-top: 14px

    &__Icon
        @include grid-center
        width: 44px
        height: 44px
        border-radius: 10px
        color: $accent
        background: $raised-background

    &__Spinner
        animation: spin 850ms linear infinite


@keyframes spin
    to
        transform: rotate(360deg)
</style>
