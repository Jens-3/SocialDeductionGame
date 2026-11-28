// Use the browser's primary language, including regional variants such as de-AT.
const browserLanguage = navigator.languages?.[0] || navigator.language || "en";
const language = /^de(?:-|$)/i.test(browserLanguage) ? "de" : "en";
document.documentElement.lang = language;

if (language === "en") {
	// These translations are static project content, never user input.
	const translations = {
		skip: "Skip to installation instructions",
		tagline: "Your game master toolkit. On your device.",
		headline: "Open.<br>Install.<br><span>Play.</span>",
		intro:
			"Social Deduction Game helps you run Werewolf, Mafia and other social deduction games.",
		open: 'Open web app <span aria-hidden="true">↗</span>',
		hint: "Use it in your browser or install it as an app.",
		steps: "A few simple steps",
		heading: "Install on your device",
		instructions:
			"First, open the web app using the button above. Follow these steps <strong>on the app page you have opened</strong>.",
		ios1: 'Open the <a href="app/">web app</a> in <strong>Safari</strong>.',
		ios2: "Tap <strong>Share</strong> (the square with an upward arrow). Depending on your Safari version, you may find it in the menu.",
		ios3: "Select <strong>Add to Home Screen</strong>. Scroll down the list if needed.",
		ios4: "If available, enable <strong>Open as Web App</strong>. Tap <strong>Add</strong>.",
		ios5: "Launch Social Deduction Game using the new icon on your Home Screen.",
		apple: "Apple instructions ↗",
		android1: 'Open the <a href="app/">web app</a> in <strong>Chrome</strong>.',
		android2: "Open the <strong>three-dot menu</strong>.",
		android3:
			"Select <strong>Install and create shortcut</strong>, then <strong>Install</strong>. Depending on your browser version, the menu item may also be called <strong>Add to home screen</strong>.",
		android4: "Confirm the installation and open the app using its new icon.",
		google: "Google instructions ↗",
		desktopBrowser: "Chrome or Microsoft Edge",
		desktop1:
			'Open the <a href="app/">web app</a> in <strong>Chrome</strong> or <strong>Edge</strong>.',
		desktop2:
			"Click the <strong>install icon in the address bar</strong> when it appears.",
		desktop3:
			"Confirm by selecting <strong>Install</strong>. The app opens in its own window.",
		desktopNote:
			"In Edge, you can also install the site as an app from the three-dot menu under <strong>More tools → Apps</strong>. If your browser does not offer installation, you can still use the app in your browser.",
		microsoft: "Microsoft instructions ↗",
		offlineTitle: "Play offline, too",
		offline:
			"Let the app load completely with an internet connection the first time you open it. Once its files are cached, it works offline. Games and rule sets are stored locally on your device. Export important data as a JSON backup: clearing website data deletes it.",
		privacy: "Privacy policy",
		badge: "Web app",
		footer: "Social Deduction Game · Web app",
	};
	for (const element of document.querySelectorAll("[data-i18n]")) {
		const translation = translations[element.dataset.i18n];
		if (translation !== undefined) element.innerHTML = translation;
	}
	document.title = "Social Deduction Game · Install the web app";
	document.querySelector('meta[name="description"]').content =
		"Open Social Deduction Game as a web app and install it on iPhone, Android or your computer.";
	document.querySelector('[data-i18n="privacy"]').href =
		"legal/en/privacy-policy.html";
	document.querySelector('[data-i18n="apple"]').href =
		"https://support.apple.com/en-us/guide/iphone/iphea86e5236/ios";
	document.querySelector('[data-i18n="google"]').href =
		"https://support.google.com/chrome/answer/9658361?hl=en&co=GENIE.Platform%3DAndroid";
}
