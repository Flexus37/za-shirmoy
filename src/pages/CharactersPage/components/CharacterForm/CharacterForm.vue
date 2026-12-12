<script setup lang="ts">
import { AppButton } from "@components/AppButton"
import { BaseDialog } from "@components/BaseDialog"
import { SelectField } from "@components/SelectField"

import { CHARACTER_KINDS } from "@constants/characters"
import { LIMITS } from "@constants/forms"

import type { Character, CharacterDraft } from "@/types/character"

import { useCharacterForm } from "./composables/useCharacterForm"

const props = defineProps<{ character?: Character }>()
const emit = defineEmits<{ save: [draft: CharacterDraft]; close: [] }>()
const { draft, hasNameError, submit } = useCharacterForm(props.character, (draft) =>
    emit("save", draft)
)
</script>

<template>
    <BaseDialog
        :title="character ? 'Редактировать персонажа' : 'Новый персонаж'"
        @close="emit('close')"
    >
        <form class="Form" @submit.prevent="submit">
            <label class="Form__Field">
                <span id="character-name-label">Имя</span>
                <input
                    ref="name"
                    aria-labelledby="character-name-label"
                    v-model="draft.name"
                    autofocus
                    required
                    :maxlength="LIMITS.name"
                    :aria-invalid="hasNameError || undefined"
                    :aria-describedby="hasNameError ? 'character-name-error' : undefined"
                    @input="hasNameError = false"
                />
                <span v-if="hasNameError" id="character-name-error" class="Form__Error" role="alert"
                    >Введите имя персонажа.</span
                >
            </label>
            <label class="Form__Field">
                <span id="character-role-label">Роль</span>
                <SelectField v-model="draft.kind" aria-labelledby="character-role-label">
                    <option v-for="(label, kind) in CHARACTER_KINDS" :key="kind" :value="kind">
                        {{ label }}
                    </option>
                </SelectField>
            </label>
            <div class="Form__Grid">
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
                    Модификатор инициативы
                    <input
                        v-model.number="draft.modifier"
                        type="number"
                        :min="-LIMITS.modifier"
                        :max="LIMITS.modifier"
                        required
                    />
                </label>
            </div>
            <label class="Form__Field">
                Описание
                <textarea v-model="draft.description" rows="3" :maxlength="LIMITS.description" />
            </label>
            <div class="Form__Actions">
                <AppButton tone="primary" type="submit">Сохранить</AppButton>
                <AppButton tone="quiet" @click="emit('close')">Отмена</AppButton>
            </div>
        </form>
    </BaseDialog>
</template>
