<script setup lang="ts">
import { X } from "@lucide/vue"

import { AppButton } from "@components/AppButton"

import { useBaseDialog } from "./composables/useBaseDialog"

defineProps<{ title: string; subtitle?: string; wide?: boolean }>()
const emit = defineEmits<{ close: [] }>()
const { titleId } = useBaseDialog()
</script>

<template>
    <Teleport to="body">
        <dialog
            ref="dialog"
            class="BaseDialog"
            :class="{ 'BaseDialog--Wide': wide }"
            :aria-labelledby="titleId"
            @cancel.prevent="emit('close')"
            @click.self="emit('close')"
        >
            <div class="BaseDialog__Surface">
                <header class="BaseDialog__Header">
                    <div>
                        <h2 :id="titleId">{{ title }}</h2>
                        <p v-if="subtitle">{{ subtitle }}</p>
                    </div>
                    <AppButton tone="quiet" compact aria-label="Закрыть" @click="emit('close')">
                        <X :size="21" aria-hidden="true" />
                    </AppButton>
                </header>
                <slot />
            </div>
        </dialog>
    </Teleport>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *

@use "@styles/adaptive"

.BaseDialog
    width: min(464px, calc(100vw - 32px))
    max-height: calc(100dvh - 16px)
    padding: 0
    color: $text
    background: $panel-background
    border: 1px solid $control-border
    border-radius: var(--radius)
    overscroll-behavior: contain
    box-shadow: 0 24px 80px $dialog-shadow
    &::backdrop
        background: $dialog-backdrop
    &--Wide
        width: min(544px, calc(100vw - 32px))

    &__Surface
        padding: clamp(16px, 3vw, 24px)

    &__Header
        display: flex
        align-items: start
        justify-content: space-between
        gap: 12px
        margin-bottom: 16px
        h2
            margin-top: 4px
        p
            margin-top: 3px
            color: $text-muted
            overflow-wrap: anywhere


@include adaptive.below(phone)
    .BaseDialog
        max-height: calc(100dvh - 16px)
        &.BaseDialog--Wide, &
            width: calc(100vw - 16px)
</style>
