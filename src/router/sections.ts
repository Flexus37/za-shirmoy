import { LibraryBig, ListOrdered, UsersRound } from "@lucide/vue"

export const SECTIONS = [
    { name: "initiative", label: "Инициатива", icon: ListOrdered },
    { name: "characters", label: "Персонажи", icon: UsersRound },
    { name: "reference", label: "Справочник", icon: LibraryBig },
] as const
