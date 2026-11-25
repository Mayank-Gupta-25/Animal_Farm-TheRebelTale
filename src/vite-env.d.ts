/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Base URL of the deployed Express backend on Render
   * (e.g., "https://animal-farm-api.onrender.com").
   * Leave unset in local development to use Vite's `/api` proxy.
   */
  readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
