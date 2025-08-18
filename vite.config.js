import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";

export default defineConfig({
    plugins: [
        laravel({
            input: ["resources/css/app.css", "resources/js/app.js"],
            refresh: true,
        }),
    ],
    resolve: {
        alias: {
            "@": "/resources/js",
        },
    },
    server: {
        port: 5173,
        strictPort: false,
        host: "localhost",
        hmr: {
            host: "localhost",
        },
    },
    build: {
        outDir: "public/build",
        assetsDir: "assets",
        manifest: true,
    },
    esbuild: {
        jsx: "automatic",
        jsxImportSource: "react",
    },
});
