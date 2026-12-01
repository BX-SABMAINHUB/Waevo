"use strict";

const SERVICE_WORKER_URL = "/active/uv-sw.js";
const SERVICE_WORKER_SCOPE = "/active/";
const LOCAL_HOSTS = ["localhost", "127.0.0.1"];

async function registerServiceWorker() {
  const isLocalHost = LOCAL_HOSTS.includes(window.location.hostname);

  if (window.location.protocol !== "https:" && !isLocalHost) {
    throw new Error("Los Service Workers requieren HTTPS.");
  }

  if (!("serviceWorker" in navigator)) {
    throw new Error("Este navegador no admite Service Workers.");
  }

  const registration = await navigator.serviceWorker.register(
    SERVICE_WORKER_URL,
    {
      scope: SERVICE_WORKER_SCOPE,
      updateViaCache: "none"
    }
  );

  await navigator.serviceWorker.ready;

  console.log("Waevo Service Worker registrado.");
  console.log("Alcance:", registration.scope);

  return registration;
}

registerServiceWorker().catch((error) => {
  console.error("No se pudo registrar el Service Worker de Waevo:", error);
});
