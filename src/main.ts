import { createPinia } from "pinia"
import { createApp } from "vue"

import "@fontsource-variable/manrope"
import "@fontsource/noto-serif/cyrillic-600.css"
import "@fontsource/noto-serif/latin-600.css"
import "@styles/index.sass"

import { router } from "@router/index"

import App from "./App.vue"

createApp(App).use(createPinia()).use(router).mount("#app")
