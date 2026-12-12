<script setup lang="ts">
import { Heart, Minus, Plus } from "@lucide/vue"
import { ref } from "vue"

import { AppButton } from "@components/AppButton"
import { BaseDialog } from "@components/BaseDialog"

import { LIMITS } from "@constants/forms"

import type { Participant } from "@/types/encounter"

defineProps<{ participant: Participant }>()
const emit = defineEmits<{ apply: [amount: number]; close: [] }>()
const amount = ref<number | "">(1)

const submitChange = ({ submitter }: SubmitEvent) => {
    if (amount.value === "") return

    const action = submitter?.getAttribute("value")
    if (action === "damage") emit("apply", -amount.value)
    if (action === "heal") emit("apply", amount.value)
}

const selectAmount = ({ target }: FocusEvent) => {
    if (target instanceof HTMLInputElement) target.select()
}
</script>

<template>
    <BaseDialog title="Изменить здоровье" :subtitle="participant.name" @close="emit('close')">
        <p class="HealthDialog__CurrentHealth">
            <Heart :size="21" aria-hidden="true" /> {{ participant.hp }} /
            {{ participant.maxHp }} ОЗ
        </p>
        <form class="Form" @submit.prevent="submitChange">
            <label class="Form__Field">
                Количество ОЗ
                <input
                    v-model.number="amount"
                    type="number"
                    inputmode="numeric"
                    min="1"
                    :max="LIMITS.maxHp"
                    required
                    autofocus
                    @focus="selectAmount"
                />
            </label>
            <div class="Form__Grid">
                <AppButton type="submit" tone="danger" value="damage">
                    <Minus :size="18" aria-hidden="true" />Урон
                </AppButton>
                <AppButton type="submit" tone="primary" value="heal">
                    <Plus :size="18" aria-hidden="true" />Лечение
                </AppButton>
            </div>
        </form>
    </BaseDialog>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *

.HealthDialog__CurrentHealth
    display: flex
    align-items: center
    gap: 8px
    color: $success
    font-weight: 750
    margin-bottom: 14px
</style>
