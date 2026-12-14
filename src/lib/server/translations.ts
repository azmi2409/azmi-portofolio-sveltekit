// Only editorial fields can vary. Publication state, URLs and identity come from the original.
export function translations<T extends { slug: string }>(
	originals: T[],
	files: Record<string, Record<string, unknown>>,
	fields: (keyof T & string)[]
) {
	const bySlug = new Map(originals.map((entry) => [entry.slug, entry]));
	const localized = new Map<string, T>();
	for (const [path, values] of Object.entries(files)) {
		const slug = path.slice(path.lastIndexOf('/') + 1, -4);
		const source = bySlug.get(slug);
		if (!source || Object.keys(values).some((key) => !fields.includes(key as keyof T & string))) {
			throw new Error(`Unexpected translation or field: ${path}`);
		}
		for (const field of fields) {
			const value = values[field];
			if (source[field] === undefined && value === undefined) continue;
			const valid = Array.isArray(source[field])
				? Array.isArray(value) && value.length > 0 && value.every(nonempty)
				: nonempty(value);
			if (!valid) throw new Error(`Missing or invalid ${field}: ${path}`);
		}
		localized.set(slug, { ...source, ...values });
	}
	return localized;
}

function nonempty(value: unknown): value is string {
	return typeof value === 'string' && value.trim().length > 0;
}
