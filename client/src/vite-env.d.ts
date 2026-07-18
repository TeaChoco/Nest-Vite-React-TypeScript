/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_CLIENT_BASE: string;
    readonly VITE_MODE: string;
    readonly VITE_CLIENT_HOST: string;
    readonly VITE_CLIENT_PORT: number;
    readonly VITE_API_URL: string;
    readonly VITE_API_TOKEN_KEY: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
