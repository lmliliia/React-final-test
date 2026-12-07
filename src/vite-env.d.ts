/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TMDB_TOKEN: string;
  readonly VITE_TMDB_LANGUAGE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
