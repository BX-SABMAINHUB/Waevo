"use strict";

const swAllowedHostnames = ["localhost", "127.0.0.1"];

async function registerSW() {
  if (
    location.protocol !== "https:" &&
    !swAllowedHostnames.includes(location.hostname)
  ) {
    throw new Error("Los Service Workers requieren HTTPS.");
  }

  if (!("serviceWorker" in navigator)) {
    throw new Error("Este navegador no admite Service Workers.");
  }

  const registration = await navigator.serviceWorker.register(
    "/active/uv/uv.sw.js",
    { scope: "/active/" }
  );

  await navigator.serviceWorker.ready;
  console.log("Service Worker registrado:", registration.scope);
}

registerSW().catch((error) => {
  console.error("No se pudo registrar el Service Worker:", error);
});
