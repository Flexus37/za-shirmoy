<script setup lang="ts">
import { Plus, UsersRound } from "@lucide/vue"

import { AppButton } from "@components/AppButton"
import { BaseDialog } from "@components/BaseDialog"
import { SearchField } from "@components/SearchField"
import { SelectField } from "@components/SelectField"
import { StatePanel } from "@components/StatePanel"

import { CHARACTER_KINDS } from "@constants/characters"

import { CharacterCard } from "./components/CharacterCard"
import { CharacterForm } from "./components/CharacterForm"
import { useCharactersPage } from "./composables/useCharactersPage"

const {
    characters,
    dialog,
    searchQuery,
    selectedRole,
    filteredCharacters,
    addedCharacterName,
    closeDialog,
    saveFromDialog,
    confirmRemoval,
    addToInitiative,
    clearFilters,
} = useCharactersPage()
</script>

<template>
    <div class="PageStack">
        <header class="PageHeader">
            <div>
                <h1>Персонажи</h1>
                <p>Герои, НПС и противники, которых можно быстро добавить в инициативу.</p>
            </div>
            <AppButton tone="primary" @click="dialog = { kind: 'new' }"
                ><Plus :size="20" aria-hidden="true" />Новый персонаж</AppButton
            >
        </header>

        <div v-if="characters.length" class="CharactersPage__Filters">
            <SearchField
                v-model="searchQuery"
                label="Поиск персонажей"
                placeholder="Имя персонажа"
            />
            <label>
                <span id="character-filter-label" class="VisuallyHidden">Роль персонажа</span>
                <SelectField v-model="selectedRole" aria-labelledby="character-filter-label">
                    <option value="">Все роли</option>
                    <option v-for="(label, kind) in CHARACTER_KINDS" :key="kind" :value="kind">
                        {{ label }}
                    </option>
                </SelectField>
            </label>
        </div>

        <div v-if="addedCharacterName" class="CharactersPage__Notification Panel">
            <p role="status">В инициативу добавлен персонаж «{{ addedCharacterName }}».</p>
            <AppButton tone="quiet" :to="{ name: 'initiative' }">Открыть инициативу</AppButton>
        </div>

        <ul
            v-if="filteredCharacters.length"
            class="CharactersPage__Cards"
            aria-label="Список персонажей"
        >
            <CharacterCard
                v-for="character in filteredCharacters"
                :key="character.id"
                :character="character"
                @add="addToInitiative(character)"
                @edit="dialog = { kind: 'edit', character }"
                @remove="dialog = { kind: 'remove', character }"
            />
        </ul>
        <StatePanel
            v-else
            v-bind="
                characters.length
                    ? { title: 'Никого не нашли', detail: 'Попробуйте другое имя или роль.' }
                    : {
                          title: 'Персонажей пока нет',
                          detail: 'Создайте заготовку героя или противника для будущих боёв.',
                      }
            "
        >
            <template #icon><UsersRound :size="27" aria-hidden="true" /></template>
            <AppButton v-if="characters.length" @click="clearFilters">Сбросить фильтры</AppButton>
        </StatePanel>

        <CharacterForm
            v-if="dialog?.kind === 'new' || dialog?.kind === 'edit'"
            :character="dialog.kind === 'edit' ? dialog.character : undefined"
            @save="saveFromDialog"
            @close="closeDialog"
        />
        <BaseDialog
            v-if="dialog?.kind === 'remove'"
            title="Удалить персонажа?"
            @close="closeDialog"
        >
            <div class="Form">
                <p>
                    «{{ dialog.character.name }}» исчезнет из библиотеки. Участники текущего боя
                    сохранятся.
                </p>
                <div class="Form__Actions">
                    <AppButton autofocus @click="closeDialog">Отмена</AppButton>
                    <AppButton tone="danger" @click="confirmRemoval">Удалить</AppButton>
                </div>
            </div>
        </BaseDialog>
    </div>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *

.CharactersPage
    &__Filters
        display: grid
        grid-template-columns: minmax(0, 432px) minmax(128px, 176px)
        gap: 10px
        align-items: center

    &__Cards
        display: grid
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 304px), 1fr))
        gap: clamp(14px, 2vw, 19px)
        list-style: none
        padding: 0

    &__Notification
        display: flex
        flex-wrap: wrap
        align-items: center
        justify-content: space-between
        gap: 0 6px
        color: $success
        padding: 7px 10px 7px 16px

@media (width < 430px)
    .CharactersPage__Filters
        grid-template-columns: 1fr
</style>
