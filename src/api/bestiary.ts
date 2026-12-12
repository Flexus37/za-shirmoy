import type { Creature, CreatureSummary } from "./types"

const MONSTERS_URL = "https://www.dnd5eapi.co/api/2014/monsters"
export const API_DOCS = "https://docs.dnd5eapi.co/api/get-list-of-monsters-with-optional-filtering"

export class ReferenceHttpError extends Error {
    constructor(public readonly status: number) {
        super(`D&D 5e SRD API returned ${status}`)
    }
}

const request = async <T>(url: string, signal: AbortSignal): Promise<T> => {
    const response = await fetch(url, {
        signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]),
    })
    if (!response.ok) throw new ReferenceHttpError(response.status)
    return response.json() as Promise<T>
}

let creatureIndex: CreatureSummary[] | undefined

export const fetchCreatures = async (signal: AbortSignal) => {
    if (creatureIndex) return creatureIndex

    const result = await request<{ results: CreatureSummary[] }>(MONSTERS_URL, signal)
    if (
        !Array.isArray(result?.results) ||
        !result.results.every(
            (entry) => typeof entry?.name === "string" && typeof entry.index === "string"
        )
    )
        throw new Error("D&D 5e SRD API returned an invalid list")

    if (result.results.length) creatureIndex = result.results
    return result.results
}

export const fetchCreature = async (index: string, signal: AbortSignal) => {
    const result = await request<Creature>(`${MONSTERS_URL}/${encodeURIComponent(index)}`, signal)
    if (
        !result ||
        typeof result.name !== "string" ||
        typeof result.hit_points !== "number" ||
        !Array.isArray(result.armor_class)
    )
        throw new Error("D&D 5e SRD API returned an invalid creature")
    return result
}
