import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = 'src/assets/images';
const OUT_DIR = 'static/images';
const WIDTHS = [640, 1280];
const EXTENSIONS = new Set(['.png', '.jpg', '.jpeg']);

let entries;
try {
	entries = await readdir(SRC_DIR, { withFileTypes: true });
} catch (err) {
	if (err.code === 'ENOENT') {
		console.log(`[images] ${SRC_DIR} not found, skipping.`);
		process.exit(0);
	}
	throw err;
}

const files = entries
	.filter((e) => e.isFile() && EXTENSIONS.has(path.extname(e.name).toLowerCase()))
	.map((e) => e.name);

if (files.length === 0) {
	console.log(`[images] no .png/.jpg/.jpeg files in ${SRC_DIR}, skipping.`);
	process.exit(0);
}

await mkdir(OUT_DIR, { recursive: true });

for (const file of files) {
	const baseName = path.basename(file, path.extname(file));
	for (const width of WIDTHS) {
		await sharp(path.join(SRC_DIR, file))
			.resize({ width, withoutEnlargement: true })
			.webp({ quality: 80 })
			.toFile(path.join(OUT_DIR, `${baseName}-${width}.webp`));
	}
}

console.log(`[images] optimized ${files.length} file(s) -> ${OUT_DIR}`);
