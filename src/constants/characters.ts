import type { Character, CharacterDraft, CharacterKind } from "@/types/character"

export const CHARACTER_KINDS: Record<CharacterKind, string> = {
    hero: "Герой",
    npc: "НПС",
    enemy: "Враг",
}

export const EMPTY_CHARACTER: CharacterDraft = {
    name: "",
    kind: "hero",
    description: "",
    maxHp: 10,
    modifier: 0,
}

export const INITIAL_CHARACTERS: Character[] = [
    {
        id: "kael",
        name: "Каэл",
        kind: "hero",
        description:
            "Следопыт из Вороньей долины. Ищет брата, пропавшего у заставы. Замечает следы там, где остальные видят только грязь.",
        maxHp: 24,
        modifier: 3,
    },
    {
        id: "mira",
        name: "Мира",
        kind: "hero",
        description:
            "Знает старые песни долины и историю обсерватории. Пообещала вернуть картографу его пропавшую записную книжку.",
        maxHp: 18,
        modifier: 2,
    },
    {
        id: "cartographer-npc",
        name: "Ида-картограф",
        kind: "npc",
        description:
            "Просит говорить тише. Знает обходную тропу и рисует карту только тому, кто назовёт имя пропавшего проводника.",
        maxHp: 9,
        modifier: 1,
    },
    {
        id: "scout",
        name: "Дозорный заставы",
        kind: "enemy",
        description:
            "Слышит шаги на мосту раньше, чем различает лица. По сигналу фонаря отступает к обсерватории.",
        maxHp: 7,
        modifier: 2,
    },
    {
        id: "mist-echo",
        name: "Эхо тумана",
        kind: "enemy",
        description: "Откликается на голос последнего, кто вошёл в обсерваторию.",
        maxHp: 15,
        modifier: 1,
    },
]
