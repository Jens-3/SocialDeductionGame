import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { validateMavenPom } from "./maven_pom_validation.mjs";

const updateHint = "Run pnpm licenses:update to refresh the local Maven POMs.";

export function mavenPomLocation(group, artifact, version) {
	if (
		[group, artifact, version].some(
			(part) =>
				typeof part !== "string" ||
				!/^[a-z\d_.+-]+$/iu.test(part) ||
				part === "." ||
				part === "..",
		) ||
		group.split(".").some((part) => !part)
	)
		throw new Error(
			`Invalid Maven coordinate: ${group}:${artifact}:${version}`,
		);
	const file = `${group.replaceAll(".", "/")}/${artifact}/${version}/${artifact}-${version}.pom`;
	const repository = group.startsWith("androidx.")
		? "https://dl.google.com/dl/android/maven2"
		: "https://repo.maven.apache.org/maven2";
	return {
		coordinate: `${group}:${artifact}:${version}`,
		file,
		source: `${repository}/${file}`,
	};
}

export function createMavenPomStore(directory, { update = false } = {}) {
	/** @type {Map<string, Promise<{text: string, url: string, metadata: ReturnType<typeof validateMavenPom>}>>} */
	const reads = new Map();
	const downloads = new Map();
	let manifestPromise;
	let manifestContent;
	const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
	async function manifest() {
		manifestPromise ??= fs
			.readFile(path.join(directory, "manifest.json"), "utf8")
			.catch((error) => {
				if (update && error.code === "ENOENT") return undefined;
				throw error;
			})
			.then((content) => {
				manifestContent = content;
				if (content === undefined) return {};
				const value = JSON.parse(content);
				if (
					value?.formatVersion !== 1 ||
					!value.artifacts ||
					typeof value.artifacts !== "object" ||
					Array.isArray(value.artifacts)
				)
					throw new Error("Invalid Maven POM manifest");
				return value.artifacts;
			})
			.catch((error) => {
				throw new Error(
					`Cannot read local Maven POM manifest: ${error.message}. ${updateHint}`,
					{ cause: error },
				);
			});
		return manifestPromise;
	}
	return {
		read(group, artifact, version) {
			const location = mavenPomLocation(group, artifact, version);
			if (!reads.has(location.coordinate))
				reads.set(
					location.coordinate,
					(async () => {
						let bytes;
						if (update) {
							const response = await fetch(location.source);
							if (!response.ok)
								throw new Error(
									`Maven POM request failed (${response.status}): ${location.source}`,
								);
							bytes = Buffer.from(
								Buffer.from(await response.arrayBuffer())
									.toString("utf8")
									.replace(/\r\n?/gu, "\n"),
							);
							if (!bytes.length)
								throw new Error(`Empty Maven POM: ${location.source}`);
							const metadata = validateMavenPom(
								bytes.toString("utf8"),
								location.coordinate,
							);
							downloads.set(location.coordinate, {
								...location,
								bytes,
								sha256: hash(bytes),
							});
							return {
								text: bytes.toString("utf8"),
								url: location.source,
								metadata,
							};
						} else {
							const entry = (await manifest())[location.coordinate];
							if (
								!entry ||
								entry.file !== location.file ||
								entry.source !== location.source ||
								!/^[a-f\d]{64}$/iu.test(entry.sha256 ?? "")
							)
								throw new Error(
									`${location.coordinate}: missing or invalid local Maven POM metadata. ${updateHint}`,
								);
							try {
								bytes = await fs.readFile(path.join(directory, location.file));
							} catch (error) {
								throw new Error(
									`${location.coordinate}: local Maven POM is unavailable. ${updateHint}`,
									{ cause: error },
								);
							}
							if (hash(bytes) !== entry.sha256.toLowerCase())
								throw new Error(
									`${location.coordinate}: local Maven POM SHA-256 mismatch. ${updateHint}`,
								);
						}
						return {
							text: bytes.toString("utf8"),
							url: location.source,
							metadata: validateMavenPom(
								bytes.toString("utf8"),
								location.coordinate,
							),
						};
					})(),
				);
			return reads.get(location.coordinate);
		},
		async commit() {
			if (!update)
				throw new Error("Cannot update Maven metadata in offline mode");
			// No cache writes occur until all downloads and license validations succeed.
			await Promise.all(reads.values());
			const previous = await manifest();
			for (const [coordinate, entry] of Object.entries(previous)) {
				const parts = coordinate.split(":");
				const expected =
					parts.length === 3 ? mavenPomLocation(...parts) : undefined;
				if (
					!expected ||
					entry?.file !== expected.file ||
					entry.source !== expected.source ||
					!/^[a-f\d]{64}$/iu.test(entry.sha256 ?? "")
				)
					throw new Error(`Invalid managed Maven POM entry: ${coordinate}`);
			}
			const root = path.resolve(directory);
			const checkedPath = async (file) => {
				const destination = path.resolve(root, file);
				const relative = path.relative(root, destination);
				if (
					!relative ||
					relative === ".." ||
					relative.startsWith(`..${path.sep}`) ||
					path.isAbsolute(relative)
				)
					throw new Error(`Unsafe Maven POM path: ${file}`);
				let current = root;
				for (const part of ["", ...relative.split(path.sep)]) {
					current = path.join(current, part);
					try {
						const stat = await fs.lstat(current);
						if (stat.isSymbolicLink())
							throw new Error(
								`Linked Maven POM path is not allowed: ${current}`,
							);
						if (current === destination && !stat.isFile())
							throw new Error(
								`Managed Maven POM path is not a file: ${current}`,
							);
					} catch (error) {
						if (error.code !== "ENOENT") throw error;
					}
				}
				return destination;
			};
			const artifacts = {};
			const writes = [];
			const removals = [];
			for (const [coordinate, { file, source, sha256, bytes }] of [
				...downloads.entries(),
			].sort(([left], [right]) => left.localeCompare(right, "en"))) {
				const destination = await checkedPath(file);
				await checkedPath(`${file}.tmp`);
				let existing;
				try {
					existing = await fs.readFile(destination);
				} catch (error) {
					if (error.code !== "ENOENT") throw error;
				}
				if (!existing || hash(existing) !== sha256)
					writes.push({ destination, bytes });
				artifacts[coordinate] = { file, source, sha256, normalization: "LF" };
			}
			for (const [coordinate, entry] of Object.entries(previous))
				if (!downloads.has(coordinate))
					removals.push(await checkedPath(entry.file));
			const file = await checkedPath("manifest.json");
			await checkedPath("manifest.json.tmp");
			const content = `${JSON.stringify({ formatVersion: 1, artifacts }, null, "\t")}\n`;
			// All reads, downloads, XML/coordinate checks and path checks precede mutations.
			for (const { destination, bytes } of writes) {
				await fs.mkdir(path.dirname(destination), { recursive: true });
				await fs.writeFile(`${destination}.tmp`, bytes);
				await fs.rename(`${destination}.tmp`, destination);
			}
			for (const destination of removals) {
				try {
					await fs.unlink(destination);
				} catch (error) {
					if (error.code !== "ENOENT") throw error;
				}
			}
			if (content !== manifestContent) {
				await fs.mkdir(directory, { recursive: true });
				await fs.writeFile(`${file}.tmp`, content);
				await fs.rename(`${file}.tmp`, file);
			}
			return { total: downloads.size, updated: writes.length };
		},
	};
}
