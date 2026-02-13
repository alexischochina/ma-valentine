export default defineEventHandler((event) => {
  const path = getRequestURL(event).pathname
  // Redirige les requêtes vers /_nuxt ou /_nuxt/ (sans fichier) pour éviter l'erreur 404
  if (path === '/_nuxt' || path === '/_nuxt/') {
    return sendRedirect(event, '/')
  }
})
