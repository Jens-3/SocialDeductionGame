// Runtime modules emitted by VitePWA's generateSW configuration in vite.config.mts.
// Resolve them through the build tool so pnpm's isolated dependency layout works.
// Do not include workbox-build itself or its build-only dependency graph.
export const shippedWorkboxPackages = [
	"workbox-core",
	"workbox-precaching",
	"workbox-routing",
	"workbox-strategies",
];

export async function workboxRuntimePackageEntries(
	projectPackageJson,
	findPackageJson,
) {
	const pluginPackageJson = await findPackageJson(
		"vite-plugin-pwa",
		projectPackageJson,
	);
	const buildPackageJson = await findPackageJson(
		"workbox-build",
		pluginPackageJson,
	);
	return shippedWorkboxPackages.map((dependency) => ({
		dependency,
		requiringPackageJson: buildPackageJson,
	}));
}
