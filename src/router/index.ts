import { createRouter, createWebHashHistory } from "vue-router"

import { CharactersPage } from "@pages/CharactersPage"
import { CreaturePage } from "@pages/CreaturePage"
import { HomePage } from "@pages/HomePage"
import { InitiativePage } from "@pages/InitiativePage"
import { ReferencePage } from "@pages/ReferencePage"

import { AppLayout } from "@/layouts/AppLayout"

export const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        {
            path: "/",
            component: AppLayout,
            children: [
                { path: "", name: "home", component: HomePage },
                {
                    path: "initiative",
                    name: "initiative",
                    component: InitiativePage,
                    meta: { title: "Инициатива", section: "initiative" },
                },
                {
                    path: "characters",
                    name: "characters",
                    component: CharactersPage,
                    meta: { title: "Персонажи", section: "characters" },
                },
                {
                    path: "reference",
                    meta: { title: "Справочник", section: "reference" },
                    children: [
                        { path: "", name: "reference", component: ReferencePage },
                        { path: ":id", name: "creature", component: CreaturePage },
                    ],
                },
                { path: ":pathMatch(.*)*", redirect: { name: "home" } },
            ],
        },
    ],
    scrollBehavior: (to, from, position) => {
        if (position) return position
        if (to.path !== from.path) return { top: 0 }
    },
})

router.afterEach((to) => {
    document.title = to.meta.title ? `За ширмой — ${to.meta.title}` : "За ширмой"
})
