<script setup lang="ts">
import { ArrowRight, BookOpen, ListX, Plus, RotateCcw, Sword } from "@lucide/vue"

import { AppButton } from "@components/AppButton"
import { BaseDialog } from "@components/BaseDialog"
import { StatePanel } from "@components/StatePanel"

import { ConditionsDialog } from "./components/ConditionsDialog"
import { HealthDialog } from "./components/HealthDialog"
import { ParticipantForm } from "./components/ParticipantForm"
import { ParticipantRow } from "./components/ParticipantRow"
import { useInitiativePage } from "./composables/useInitiativePage"

const {
    activeParticipant,
    nextParticipant,
    orderedParticipants,
    encounter,
    canRewind,
    dialog,
    closeDialog,
    stepTurn,
    loadDemoEncounter,
    saveParticipant,
    applyHealth,
    applyConditions,
    confirmRemoval,
} = useInitiativePage()
</script>

<template>
    <div class="PageStack">
        <header class="PageHeader">
            <div>
                <h1>Инициатива</h1>
                <p>Очередь ходов, здоровье и состояния участников.</p>
            </div>
        </header>

        <section
            v-if="activeParticipant"
            id="turn-summary"
            class="Panel InitiativePage__TurnSummary"
        >
            <div class="InitiativePage__TurnInfo" role="status" aria-atomic="true">
                <span class="InitiativePage__Round">Раунд {{ encounter.round }}</span>
                <div class="InitiativePage__TurnOrder">
                    <div class="InitiativePage__CurrentTurn">
                        <span>Сейчас ходит:</span>
                        <strong>{{ activeParticipant.name }}</strong>
                    </div>
                    <div v-if="nextParticipant" class="InitiativePage__NextTurn">
                        <span>Далее:</span>
                        <b>{{ nextParticipant.name }}</b>
                    </div>
                </div>
            </div>
            <div class="InitiativePage__TurnActions">
                <AppButton
                    tone="quiet"
                    compact
                    :aria-disabled="!canRewind"
                    aria-label="Предыдущий ход"
                    title="Предыдущий ход"
                    @click="canRewind && stepTurn('rewind')"
                >
                    <RotateCcw :size="19" aria-hidden="true" />
                </AppButton>
                <AppButton tone="primary" @click="stepTurn('advance')">
                    Следующий ход <ArrowRight :size="19" aria-hidden="true" />
                </AppButton>
            </div>
        </section>

        <section class="InitiativePage__Participants" aria-labelledby="participants-heading">
            <header class="InitiativePage__RosterHeader">
                <div class="InitiativePage__RosterTitle">
                    <h2 id="participants-heading">Участники</h2>
                    <span class="InitiativePage__ParticipantCount">{{
                        orderedParticipants.length
                    }}</span>
                    <AppButton
                        v-if="orderedParticipants.length"
                        tone="quiet"
                        compact
                        aria-label="Очистить очередь"
                        title="Очистить очередь"
                        @click="dialog = { kind: 'reset' }"
                    >
                        <ListX :size="19" aria-hidden="true" />
                    </AppButton>
                </div>
                <div class="Form__Actions InitiativePage__RosterActions">
                    <AppButton tone="quiet" :to="{ name: 'reference' }">
                        <BookOpen :size="18" aria-hidden="true" />Из справочника
                    </AppButton>
                    <AppButton
                        v-if="orderedParticipants.length"
                        aria-label="Добавить участника"
                        @click="dialog = { kind: 'add' }"
                    >
                        <Plus :size="20" aria-hidden="true" />
                        <span class="InitiativePage__AddLabel">Добавить участника</span>
                        <span class="InitiativePage__AddShortLabel" aria-hidden="true"
                            >Добавить</span
                        >
                    </AppButton>
                </div>
            </header>

            <div v-if="orderedParticipants.length" class="Panel InitiativePage__Roster">
                <div class="InitiativePage__ColumnHeaders" aria-hidden="true">
                    <span>Иниц.</span><span>Имя</span><span>Здоровье</span><span>Состояния</span>
                </div>
                <ol class="InitiativePage__Rows" aria-labelledby="participants-heading">
                    <ParticipantRow
                        v-for="participant in orderedParticipants"
                        :key="participant.id"
                        :participant="participant"
                        :active="participant.id === encounter.activeId"
                        @action="(kind) => (dialog = { kind, participant })"
                    />
                </ol>
            </div>
            <StatePanel
                v-else
                title="Участников пока нет"
                detail="Добавьте героя или противника, чтобы начать отслеживать ходы."
            >
                <template #icon><Sword :size="26" aria-hidden="true" /></template>
                <AppButton tone="primary" @click="dialog = { kind: 'add' }"
                    ><Plus :size="19" aria-hidden="true" />Добавить участника</AppButton
                >
                <AppButton tone="quiet" @click="loadDemoEncounter">Загрузить демо</AppButton>
            </StatePanel>
        </section>

        <ParticipantForm
            v-if="dialog?.kind === 'add' || dialog?.kind === 'edit'"
            :initial="dialog.kind === 'edit' ? dialog.participant : undefined"
            @save="saveParticipant"
            @close="closeDialog"
        />
        <HealthDialog
            v-if="dialog?.kind === 'health'"
            :participant="dialog.participant"
            @close="closeDialog"
            @apply="applyHealth"
        />
        <ConditionsDialog
            v-if="dialog?.kind === 'conditions'"
            :participant="dialog.participant"
            @close="closeDialog"
            @apply="applyConditions"
        />
        <BaseDialog
            v-if="dialog?.kind === 'remove' || dialog?.kind === 'reset'"
            :title="dialog.kind === 'remove' ? 'Удалить участника?' : 'Очистить очередь?'"
            @close="closeDialog"
        >
            <div class="Form">
                <p class="Form__Hint">
                    {{
                        dialog.kind === "remove"
                            ? dialog.participant.name + " будет удалён из текущего боя."
                            : "Будут сброшены участники, их ОЗ, состояния и раунд."
                    }}
                </p>
                <div class="Form__Actions">
                    <AppButton autofocus @click="closeDialog">Отмена</AppButton>
                    <AppButton tone="danger" @click="confirmRemoval">
                        {{ dialog.kind === "remove" ? "Удалить" : "Очистить" }}
                    </AppButton>
                </div>
            </div>
        </BaseDialog>
    </div>
</template>

<style scoped lang="sass">
@use "@styles/colors" as *
@use "@styles/utils" as *

@use "@styles/adaptive"

.InitiativePage
    &__TurnSummary
        position: sticky
        top: 6px
        z-index: 2
        display: grid
        grid-template-columns: minmax(0, 1fr) auto
        align-items: center
        gap: 12px 18px
        padding: 13px 16px
        border-inline-start: 3px solid $accent

    &__TurnInfo
        display: grid
        grid-template-columns: auto minmax(0, 1fr)
        align-items: start
        gap: 12px 18px
        min-width: 0

    &__TurnOrder
        display: flex
        flex-wrap: wrap
        align-items: baseline
        align-content: center
        gap: 6px 23px
        min-width: 0
        min-height: 38px

    &__CurrentTurn, &__NextTurn
        min-width: 0
        overflow-wrap: anywhere
        span
            color: $text-muted
            @include font-size(14px)

    &__CurrentTurn
        span
            margin-inline-end: 6px
        strong
            color: $accent
            @include font-size(17px)

    &__NextTurn
        display: flex
        align-items: baseline
        gap: 6px
        span
            flex-shrink: 0
        b
            min-width: 0
            border: 1px solid $divider
            padding: 2px 8px
            border-radius: 7px
            color: $text-soft
            background: $raised-background
            @include font-size(15px)

    &__TurnActions
        display: flex
        align-items: center
        gap: 6px

    &__Round, &__ParticipantCount
        width: fit-content
        white-space: nowrap
        background: $raised-background
        border: 1px solid $divider
        padding: 3px 9px
        border-radius: 6px
        color: $accent
        font-weight: 800
        @include font-size(14px)
        font-variant-numeric: tabular-nums

    &__Round
        display: inline-flex
        align-items: center
        min-height: 38px
        padding-inline: 11px
        @include font-size(16px)

    &__Participants
        min-width: 0
        container: participants / inline-size

    &__RosterHeader, &__RosterTitle
        display: flex
        flex-wrap: wrap
        align-items: center
        gap: 7px 10px

    &__RosterHeader
        justify-content: space-between
        margin-bottom: 10px

    &__RosterTitle h2
        margin-right: 2px

    &__RosterActions
        gap: 6px 11px

    &__AddShortLabel
        display: none

    &__Roster
        display: grid
        grid-template-columns: 46px minmax(112px, 208px) minmax(112px, max-content) minmax(0, 1fr) auto
        column-gap: 12px
        padding-inline: 13px
        background: $panel-background

    &__ColumnHeaders, &__Rows
        display: grid
        grid-template-columns: subgrid
        grid-column: 1 / -1

    &__ColumnHeaders
        align-items: center
        min-height: 42px
        color: $text-muted
        font-weight: 750
        @include font-size(13px)
        span:first-child
            text-align: center

    &__Rows
        list-style: none
        padding: 0
        margin: 0

@container participants (width < 700px)
    .InitiativePage__Roster
        grid-template-columns: 38px minmax(0, 1fr) max-content
        column-gap: 10px
        padding-inline: 10px
    .InitiativePage__ColumnHeaders
        display: none

@media (width < 920px)
    .InitiativePage__TurnSummary
        grid-template-columns: minmax(0, 1fr)
        padding: 10px 12px
    .InitiativePage__TurnActions
        justify-content: flex-end

@include adaptive.below(phone)
    .InitiativePage__TurnActions > :last-child
        flex: 1
    .InitiativePage__TurnInfo
        gap: 10px
    .InitiativePage__AddLabel
        display: none
    .InitiativePage__AddShortLabel
        display: inline
    .InitiativePage__RosterActions
        gap: 2px 5px
        width: 100%
        > :last-child
            flex: 1

@media (height < 430px)
    .InitiativePage__TurnSummary
        position: static
</style>
