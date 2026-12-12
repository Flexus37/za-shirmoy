import { ref, useTemplateRef } from "vue"

export const useNameField = () => {
    const nameInput = useTemplateRef<HTMLInputElement>("name")
    const hasNameError = ref(false)

    const validateName = (value: string) => {
        const name = value.trim()
        hasNameError.value = !name
        if (!name) nameInput.value?.focus()
        return name
    }

    return { hasNameError, validateName }
}
