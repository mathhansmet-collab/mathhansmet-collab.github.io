/* Portail « Déplacements & Sorties PMR » — service worker
   IMPORTANT : ce fichier est à la racine du site, donc sa portée couvre aussi /GPS_PMR/ et /roule-et-sors/.
   Il ne répond QU'AUX fichiers du portail ci-dessous et laisse passer tout le reste sans y toucher :
   chaque application garde son propre service worker et son propre mode hors-ligne.
   Pensez à incrémenter VERSION à chaque mise en ligne du portail. */
const VERSION = "portail-v3"; // [Maintenance 06/12/2026] + Clarimail hors ligne
const FILES = ["/", "/index.html", "/manifest.webmanifest", "/icons/icon.svg", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/icon-maskable-512.png", "/icons/apple-touch-icon.png",
  // [Maintenance] Clarimail n'a pas de service worker à lui : le portail garde sa coquille pour l'ouvrir hors ligne
  "/clarimail/", "/clarimail/index.html", "/clarimail/manifest.json", "/clarimail/icon-192.png", "/clarimail/icon-512.png", "/clarimail/apple-touch-icon.png"];
const NET_TIMEOUT_MS = 4000; // réseau trop lent → copie locale (le réseau met quand même le cache à jour)

self.addEventListener("install", (e) => {
  // [Maintenance] un fichier manquant ne bloque plus toute l'installation
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(FILES.map((f) => c.add(new Request(f, { cache: "reload" })).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  // On ne supprime que nos propres anciens caches (préfixe « portail- »), jamais ceux des applications.
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("portail-") && k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim())); // [Maintenance] prend la main tout de suite (Clarimail hors ligne dès la 1re visite)
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !FILES.includes(url.pathname)) return; // GPS PMR, Roule & Sors, APIs : pas concernés
  // Réseau d'abord (toujours la dernière version), cache en secours hors-ligne
  const home = url.pathname.startsWith("/clarimail/") ? "/clarimail/" : "/";
  const network = fetch(new Request(req.url, { cache: "no-cache" }))
    .then((res) => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(VERSION).then((c) => c.put(url.pathname, copy)).catch(() => {})); } return res; });
  network.catch(() => {});
  const fromCache = () => caches.match(url.pathname).then((r) => r || caches.match(home));
  // [Maintenance] réseau d'abord, mais copie locale si le réseau dépasse NET_TIMEOUT_MS (4G faible)
  e.respondWith((async () => {
    let timer;
    const late = new Promise((resolve) => { timer = setTimeout(() => resolve(fromCache()), NET_TIMEOUT_MS); });
    try { return (await Promise.race([network, late])) || (await network); }
    catch { return (await fromCache()) || Response.error(); }
    finally { clearTimeout(timer); }
  })());
});
