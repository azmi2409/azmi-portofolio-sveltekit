import { createHash } from 'node:crypto';

// Only editorial fields can vary. Publication state, URLs and identity come from the original.
// `sourceHash` pins each translation to the English file it was made from, so an English edit
// fails the build until the translation is updated (and its modified date stays truthful).
export function translations<T extends { slug: string }>(
	originals: T[],
	files: Record<string, Record<string, unknown>>,
	fields: (keyof T & string)[],
	sources: Record<string, string>
) {
	const bySlug = new Map(originals.map((entry) => [entry.slug, entry]));
	const localized = new Map<string, T>();
	for (const [path, values] of Object.entries(files)) {
		const slug = path.slice(path.lastIndexOf('/') + 1, -4);
		const source = bySlug.get(slug);
		const { sourceHash, ...overrides } = values;
		if (
			!source ||
			Object.keys(overrides).some((key) => !fields.includes(key as keyof T & string))
		) {
			throw new Error(`Unexpected translation or field: ${path}`);
		}
		const english = path.replace('/id/', '/');
		const current = createHash('sha256').update(sources[english]).digest('hex').slice(0, 12);
		if (sourceHash !== current) {
			throw new Error(
				`Outdated translation: ${path} was made from another revision of ${english}. ` +
					`Update the translation, then set sourceHash: '${current}'.`
			);
		}
		for (const field of fields) {
			const value = values[field];
			if (source[field] === undefined && value === undefined) continue;
			const valid = Array.isArray(source[field])
				? Array.isArray(value) && value.length > 0 && value.every(nonempty)
				: nonempty(value);
			if (!valid) throw new Error(`Missing or invalid ${field}: ${path}`);
		}
		localized.set(slug, { ...source, ...overrides });
	}
	return localized;
}

function nonempty(value: unknown): value is string {
	return typeof value === 'string' && value.trim().length > 0;
}
