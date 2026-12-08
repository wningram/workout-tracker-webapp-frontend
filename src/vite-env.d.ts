/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly PROD_BASE_URL: string;
    readonly DEV_BASE_URL: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
