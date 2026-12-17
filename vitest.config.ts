import swc from "unplugin-swc"
import { defineConfig } from "vitest/config"
import { resolve } from "path"

export default defineConfig({
    test: {
        globals: true,
        root: "./",
        environment: "node",
    },
    resolve: {
        alias: {
            src: resolve(__dirname, "./src"),
        },
    },
    plugins: [
        swc.vite({
            tsconfigFile: "./tsconfig.test.json",
            jsc: {
                parser: {
                    syntax: "typescript",
                    decorators: true,
                },
                transform: {
                    legacyDecorator: true,
                    decoratorMetadata: true,
                },
            },
        }),
    ],

})