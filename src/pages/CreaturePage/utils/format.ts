import type { Creature } from "@api/types"

const SIZES: Record<string, string> = {
    Tiny: "Крошечный",
    Small: "Маленький",
    Medium: "Средний",
    Large: "Большой",
    Huge: "Огромный",
    Gargantuan: "Громадный",
}

const TYPES: Record<string, string> = {
    aberration: "Аберрация",
    beast: "Зверь",
    celestial: "Небожитель",
    construct: "Конструкт",
    dragon: "Дракон",
    elemental: "Элементаль",
    fey: "Фея",
    fiend: "Исчадие",
    giant: "Великан",
    humanoid: "Гуманоид",
    monstrosity: "Монстр",
    ooze: "Слизь",
    plant: "Растение",
    undead: "Нежить",
}

const CR_FRACTIONS: Record<number, string> = { 0.125: "1/8", 0.25: "1/4", 0.5: "1/2" }

export const formatCreatureKind = ({ size, type }: Creature) => {
    return [SIZES[size] ?? size, TYPES[type] ?? type].filter(Boolean).join(" · ")
}

export const formatChallenge = (value: number) => {
    return CR_FRACTIONS[value] ?? value
}
