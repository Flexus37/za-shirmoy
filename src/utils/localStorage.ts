export const readStoredJson = <T>(key: string): T | undefined => {
    try {
        const value = window.localStorage.getItem(key)
        return value === null ? undefined : (JSON.parse(value) as T)
    } catch {
        return undefined
    }
}

export const writeStoredJson = <T>(key: string, value: T): void => {
    try {
        window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
        // The current session can continue when storage is disabled or full.
    }
}
