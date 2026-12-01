"use strict";

const SW_SCRIPT = "/active/uv-sw.js";
const SW_SCOPE = "/active/";

async function registerWaevoServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    throw new Error("Este navegador no admite Service Workers.");
  }

  if (!window.isSecureContext) {
    throw new Error("Waevo debe abrirse mediante HTTPS para registrar el Service Worker.");
  }

  const registration = await navigator.serviceWorker.register(SW_SCRIPT, {
    scope: SW_SCOPE,
    updateViaCache: "none"
  });

  await navigator.serviceWorker.ready;

  console.info("Waevo Service Worker activo:", registration.scope);
  return registration;
}

registerWaevoServiceWorker().catch((error) => {
  console.error("No se pudo iniciar el Service Worker de Waevo:", error);
});
