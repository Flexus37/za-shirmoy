import { computed, ref, watch } from "vue"
import { useRoute, useRouter } from "vue-router"

import { fetchCreatures } from "@api/bestiary"

import { useRequest } from "@composables/useRequest"

const PAGE_SIZE = 24

export const useReferencePage = () => {
    const route = useRoute()
    const router = useRouter()
    const { state, retry } = useRequest(
        () => "monsters",
        (_, signal) => fetchCreatures(signal)
    )
    const query = computed({
        get: () => (typeof route.query.q === "string" ? route.query.q : ""),
        set: (value: string) => {
            void router.replace({ query: value ? { q: value } : {} })
        },
    })
    const limit = ref(PAGE_SIZE)
    const matches = computed(() => {
        if (state.value.status !== "success") return []
        const text = query.value.trim().toLowerCase()
        return state.value.data.filter(({ name }) => name.toLowerCase().includes(text))
    })
    const rows = computed(() => matches.value.slice(0, limit.value))
    watch(query, () => {
        limit.value = PAGE_SIZE
    })

    return {
        query,
        state,
        retry,
        matches,
        rows,
        more: () => {
            limit.value += PAGE_SIZE
        },
    }
}
