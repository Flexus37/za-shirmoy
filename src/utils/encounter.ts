import type { Encounter, Participant } from "@/types/encounter"

export const sortParticipants = (participants: Participant[]) => {
    return [...participants].sort((a, b) => b.initiative - a.initiative)
}

export const advanceTurn = (encounter: Encounter): Encounter => {
    const ordered = sortParticipants(encounter.participants)
    if (ordered.length === 0) return encounter

    const activeIndex = ordered.findIndex(({ id }) => id === encounter.activeId)
    const nextIndex = (activeIndex + 1) % ordered.length
    return {
        ...encounter,
        activeId: ordered[nextIndex].id,
        round: encounter.round + Number(activeIndex >= 0 && nextIndex === 0),
    }
}

export const removeParticipant = (encounter: Encounter, id: string): Encounter => {
    const participants = encounter.participants.filter((participant) => participant.id !== id)
    if (participants.length === 0) return { participants, activeId: null, round: 1 }
    if (id !== encounter.activeId) return { ...encounter, participants }
    return { ...advanceTurn(encounter), participants }
}

export const changeHp = (participant: Participant, amount: number): Participant => {
    return { ...participant, hp: Math.max(0, Math.min(participant.maxHp, participant.hp + amount)) }
}

export const rewindTurn = (encounter: Encounter): Encounter => {
    const ordered = sortParticipants(encounter.participants)
    const activeIndex = ordered.findIndex(({ id }) => id === encounter.activeId)
    if (activeIndex < 0 || (activeIndex === 0 && encounter.round === 1)) return encounter

    const previousIndex = (activeIndex + ordered.length - 1) % ordered.length
    return {
        ...encounter,
        activeId: ordered[previousIndex].id,
        round: encounter.round - Number(activeIndex === 0),
    }
}
