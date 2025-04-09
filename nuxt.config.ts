export default defineNuxtConfig({
  ssr: false, // Isso transforma seu Nuxt em SPA
  target: "static", // Garantia de SPA pura em build
  app: {
    baseURL: "/", // ou '/starships/' se quiser publicar em subcaminho
  },
  modules: ["@nuxtjs/tailwindcss"],
});
