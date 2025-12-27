/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_HOST: string;
  // ajoute ici d’autres variables VITE_ si nécessaire
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
