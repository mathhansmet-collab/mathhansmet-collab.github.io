/* Portail « Déplacements & Sorties PMR » — service worker
   IMPORTANT : ce fichier est à la racine du site, donc sa portée couvre aussi /GPS_PMR/ et /roule-et-sors/.
   Il ne répond QU'AUX fichiers du portail ci-dessous et laisse passer tout le reste sans y toucher :
   chaque application garde son propre service worker et son propre mode hors-ligne.
   Pensez à incrémenter VERSION à chaque mise en ligne du portail. */
const VERSION = "portail-v1";
const FILES = ["/", "/index.html", "/manifest.webmanifest", "/icons/icon.svg", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/icon-maskable-512.png", "/icons/apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  // On ne supprime que nos propres anciens caches (préfixe « portail- »), jamais ceux des applications.
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("portail-") && k !== VERSION).map((k) => caches.delete(k)))));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !FILES.includes(url.pathname)) return; // GPS PMR, Roule & Sors, APIs : pas concernés
  // Réseau d'abord (toujours la dernière version), cache en secours hors-ligne
  e.respondWith(
    fetch(new Request(req.url, { cache: "no-cache" }))
      .then((res) => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(url.pathname, copy)); } return res; })
      .catch(() => caches.match(url.pathname).then((r) => r || caches.match("/")))
  );
});
