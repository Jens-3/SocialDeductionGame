// Retire the earlier PWA worker at the website root after moving the app to app/.
// The app's own worker under app/sw.js is unaffected. Existing pages are not reloaded.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
	event.waitUntil(self.registration.unregister());
});
