<script setup lang="ts">
import { Dice5 } from "@lucide/vue"

import { AppButton } from "@components/AppButton"
import { BaseDialog } from "@components/BaseDialog"
import { SelectField } from "@components/SelectField"

import { CHARACTER_KINDS } from "@constants/characters"
import { LIMITS } from "@constants/forms"

import type { InitiativeEntry, Participant } from "@/types/encounter"

import { useParticipantForm } from "./composables/useParticipantForm"

const props = defineProps<{ initial?: Participant }>()
const emit = defineEmits<{
    save: [draft: InitiativeEntry]
    close: []
}>()
const {
    characters,
    hasNameError,
    draft,
    initiative,
    templateId,
    isEditing,
    applyTemplate,
    submit,
} = useParticipantForm(props.initial, (draft) => emit("save", draft))
</script>

<template>
    <BaseDialog
        :title="isEditing ? 'Редактировать участника' : 'Добавить участника'"
        @close="emit('close')"
    >
        <form class="Form" @submit.prevent="submit">
            <label v-if="!isEditing && characters.length" class="Form__Field">
                <span id="participant-template-label">Заполнить из персонажей</span>
                <SelectField
                    v-model="templateId"
                    autofocus
                    aria-labelledby="participant-template-label"
                    @change="applyTemplate"
                >
                    <option value="">Вручную</option>
                    <option
                        v-for="character in characters"
                        :key="character.id"
                        :value="character.id"
                    >
                        {{ character.name }}
                    </option>
                </SelectField>
            </label>
            <label class="Form__Field">
                <span id="participant-name-label">Имя</span>
                <input
                    ref="name"
                    aria-labelledby="participant-name-label"
                    v-model="draft.name"
                    autocomplete="off"
                    required
                    :maxlength="LIMITS.name"
                    :autofocus="!characters.length || isEditing"
                    :aria-invalid="hasNameError || undefined"
                    :aria-describedby="hasNameError ? 'participant-name-error' : undefined"
                    @input="hasNameError = false"
                />
                <span
                    v-if="hasNameError"
                    id="participant-name-error"
                    class="Form__Error"
                    role="alert"
                    >Введите имя участника.</span
                >
            </label>
            <div class="Form__Grid">
                <label class="Form__Field">
                    <span id="participant-role-label">Роль</span>
                    <SelectField v-model="draft.kind" aria-labelledby="participant-role-label">
                        <option
                            v-for="(label, value) in CHARACTER_KINDS"
                            :key="value"
                            :value="value"
                        >
                            {{ label }}
                        </option>
                    </SelectField>
                </label>
                <label class="Form__Field">
                    Максимум ОЗ
                    <input
                        v-model.number="draft.maxHp"
                        type="number"
                        min="1"
                        :max="LIMITS.maxHp"
                        required
                    />
                </label>
                <label class="Form__Field">
                    Модификатор
                    <input
                        v-model.number="draft.modifier"
                        type="number"
                        :min="-LIMITS.modifier"
                        :max="LIMITS.modifier"
                        required
                    />
                </label>
                <label class="Form__Field">
                    Инициатива
                    <input
                        v-model.number="initiative"
                        type="number"
                        :min="LIMITS.minInitiative"
                        :max="LIMITS.maxInitiative"
                        :required="isEditing"
                        placeholder="Авто"
                        :aria-describedby="isEditing ? undefined : 'initiative-autofill'"
                    />
                </label>
            </div>
            <p
                v-if="!isEditing"
                id="initiative-autofill"
                class="Form__Hint ParticipantForm__RollHint"
            >
                <Dice5 :size="18" aria-hidden="true" /> Пустая инициатива — бросок d20 с
                модификатором.
            </p>
            <div class="Form__Actions">
                <AppButton tone="primary" type="submit">{{
                    isEditing ? "Сохранить" : "Добавить"
                }}</AppButton>
                <AppButton tone="quiet" @click="emit('close')">Отмена</AppButton>
            </div>
        </form>
    </BaseDialog>
</template>

<style scoped lang="sass">
.ParticipantForm__RollHint
    display: flex
    align-items: flex-start
    gap: 7px
</style>
