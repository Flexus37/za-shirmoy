import vue from "@vitejs/plugin-vue"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"

import tsconfig from "./tsconfig.json" with { type: "json" }

export default defineConfig({
    base: "./",
    plugins: [vue()],
    resolve: {
        alias: Object.fromEntries(
            Object.entries(tsconfig.compilerOptions.paths).map(([pattern, [directory]]) => [
                pattern.replace("/*", ""),
                fileURLToPath(new URL(directory.replace("/*", ""), import.meta.url)),
            ])
        ),
    },
})
