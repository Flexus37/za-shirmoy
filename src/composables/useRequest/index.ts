import { onScopeDispose, ref, shallowRef, watch } from "vue"

import { ReferenceHttpError } from "@api/bestiary"

type ReferenceState<T> =
    { status: "loading" } | { status: "error"; notFound: boolean } | { status: "success"; data: T }

export const useRequest = <T>(
    key: () => string,
    get: (key: string, signal: AbortSignal) => Promise<T>
) => {
    const state = shallowRef<ReferenceState<T>>({ status: "loading" })
    const attempt = ref(0)
    let request: AbortController | undefined

    watch(
        [key, attempt],
        async ([value]) => {
            request?.abort()
            const current = new AbortController()
            request = current
            state.value = { status: "loading" }
            try {
                const data = await get(value, current.signal)
                if (!current.signal.aborted) state.value = { status: "success", data }
            } catch (error) {
                if (!current.signal.aborted) {
                    state.value = {
                        status: "error",
                        notFound: error instanceof ReferenceHttpError && error.status === 404,
                    }
                }
            }
        },
        { immediate: true }
    )

    onScopeDispose(() => request?.abort())
    return {
        state,
        retry: () => {
            attempt.value += 1
        },
    }
}
