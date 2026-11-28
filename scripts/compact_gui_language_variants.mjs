import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const defaultDirectory = path.join(root, "src/gui/i18n");
const infrastructure = new Set([
	"messages.ts",
	"pluralRules.ts",
	"registry.ts",
	"translate.ts",
]);

function unwrap(expression) {
	while (
		ts.isSatisfiesExpression(expression) ||
		ts.isAsExpression(expression) ||
		ts.isParenthesizedExpression(expression)
	)
		expression = expression.expression;
	return expression;
}

function literal(expression) {
	expression = unwrap(expression);
	if (ts.isStringLiteralLike(expression)) return expression.text;
	if (ts.isNumericLiteral(expression)) return Number(expression.text);
	if (
		ts.isPrefixUnaryExpression(expression) &&
		expression.operator === ts.SyntaxKind.MinusToken &&
		ts.isNumericLiteral(expression.operand)
	)
		return -Number(expression.operand.text);
	if (ts.isArrayLiteralExpression(expression))
		return expression.elements.map(literal);
	if (ts.isObjectLiteralExpression(expression))
		return Object.fromEntries(
			expression.properties.map((property) => {
				if (
					!ts.isPropertyAssignment(property) ||
					!(
						ts.isStringLiteralLike(property.name) ||
						ts.isIdentifier(property.name)
					)
				)
					throw new Error("Unsupported translation value");
				return [property.name.text, literal(property.initializer)];
			}),
		);
	throw new Error(
		`Expected a string or plural translation object: ${expression.getText().slice(0, 150)}`,
	);
}

export async function readCatalog(directory = defaultDirectory) {
	const catalog = new Map();
	for (const name of (await fs.readdir(directory)).sort()) {
		if (!name.endsWith(".ts") || infrastructure.has(name)) continue;
		const source = await fs.readFile(path.join(directory, name), "utf8");
		const tree = ts.createSourceFile(
			name,
			source,
			ts.ScriptTarget.Latest,
			true,
		);
		const imports = new Map();
		let object;
		for (const statement of tree.statements) {
			if (
				ts.isImportDeclaration(statement) &&
				ts.isStringLiteral(statement.moduleSpecifier)
			) {
				const bindings = statement.importClause?.namedBindings;
				if (bindings && ts.isNamedImports(bindings))
					for (const binding of bindings.elements)
						imports.set(binding.name.text, statement.moduleSpecifier.text);
			}
			if (ts.isVariableStatement(statement))
				for (const declaration of statement.declarationList.declarations) {
					if (
						declaration.initializer &&
						ts.isObjectLiteralExpression(unwrap(declaration.initializer))
					)
						object = unwrap(declaration.initializer);
				}
		}
		if (!object) throw new Error(`${name}: translation dictionary not found`);
		let base;
		const entries = [];
		for (const property of object.properties) {
			if (ts.isSpreadAssignment(property)) {
				if (
					base ||
					property !== object.properties[0] ||
					!ts.isIdentifier(property.expression)
				)
					throw new Error(`${name}: unsupported inheritance`);
				const imported = imports.get(property.expression.text);
				if (!imported || !/^\.\/[A-Za-z0-9-]+$/u.test(imported))
					throw new Error(`${name}: base import not found`);
				base = `${imported.slice(2)}.ts`;
			} else {
				if (
					!ts.isPropertyAssignment(property) ||
					!ts.isStringLiteralLike(property.name)
				)
					throw new Error(`${name}: unsupported property`);
				entries.push({
					key: property.name.text,
					value: literal(property.initializer),
					start: property.getStart(tree),
					end: property.end,
				});
			}
		}
		catalog.set(name, { source, base, entries });
	}
	/** @type {Map<string, Record<string, string>>} */
	const resolved = new Map();
	function resolve(name, visiting = new Set()) {
		if (resolved.has(name)) return resolved.get(name);
		if (visiting.has(name))
			throw new Error(`Cyclic translation inheritance: ${name}`);
		visiting.add(name);
		const file = catalog.get(name);
		if (!file) throw new Error(`Missing translation base: ${name}`);
		const messages = {
			...(file.base ? resolve(file.base, visiting) : {}),
			...Object.fromEntries(file.entries.map(({ key, value }) => [key, value])),
		};
		visiting.delete(name);
		resolved.set(name, messages);
		return messages;
	}
	for (const name of catalog.keys()) resolve(name);
	return { catalog, resolved };
}

export function compactSource(file, baseMessages) {
	const redundant = file.entries.filter(({ key, value }) =>
		isDeepStrictEqual(value, baseMessages[key]),
	);
	let source = file.source;
	for (const entry of redundant.toReversed()) {
		const start = source.lastIndexOf("\n", entry.start - 1) + 1;
		const nextLine = source.indexOf("\n", entry.end);
		const end = nextLine < 0 ? source.length : nextLine + 1;
		if (
			!/^[\t ]*$/u.test(source.slice(start, entry.start)) ||
			!/^,?[\t ]*(?:\/\/[^\r\n]*)?\r?\n?$/u.test(source.slice(entry.end, end))
		)
			throw new Error(`Cannot safely remove entry: ${entry.key}`);
		source = source.slice(0, start) + source.slice(end);
	}
	return { source, removed: redundant.map(({ key }) => key) };
}

export async function compactVariants(
	mode = "check",
	directory = defaultDirectory,
) {
	if (!["check", "apply"].includes(mode))
		throw new Error("Expected check or apply");
	const { catalog, resolved } = await readCatalog(directory);
	const changes = [];
	for (const [name, file] of catalog) {
		if (!file.base) continue;
		const result = compactSource(file, resolved.get(file.base));
		if (result.removed.length) changes.push({ name, ...result });
	}
	if (mode === "apply") {
		for (const change of changes)
			await fs.writeFile(path.join(directory, change.name), change.source);
		const after = await readCatalog(directory);
		if (!isDeepStrictEqual(resolved, after.resolved))
			throw new Error("Resolved translations changed during compaction");
	}
	return changes;
}

if (
	process.argv[1] &&
	path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
	const mode = process.argv[2] ?? "check";
	const changes = await compactVariants(mode);
	for (const change of changes)
		console.log(`${change.name}: ${change.removed.length} redundant overrides`);
	console.log(
		JSON.stringify({
			mode,
			files: changes.length,
			removed: changes.reduce((sum, change) => sum + change.removed.length, 0),
		}),
	);
	if (mode === "check" && changes.length) process.exitCode = 1;
}
