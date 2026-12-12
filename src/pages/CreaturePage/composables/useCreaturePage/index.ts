import { computed } from "vue"
import { useRoute, useRouter } from "vue-router"

import { fetchCreature } from "@api/bestiary"
import type { Creature } from "@api/types"

import { useEncounter } from "@composables/useEncounter"
import { useRequest } from "@composables/useRequest"

export const useCreaturePage = () => {
    const route = useRoute()
    const router = useRouter()
    const { addParticipant } = useEncounter()
    const { state, retry } = useRequest(() => String(route.params.id), fetchCreature)
    const back = computed(() => ({ name: "reference", query: route.query }))

    const addToInitiative = (creature: Creature) => {
        addParticipant({
            name: creature.name,
            kind: "enemy",
            maxHp: Math.max(1, creature.hit_points),
            modifier: Math.floor(((creature.dexterity ?? 10) - 10) / 2),
        })
        void router.push({ name: "initiative" })
    }

    return { state, retry, back, addToInitiative }
}
