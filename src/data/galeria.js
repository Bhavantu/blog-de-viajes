// Álbumes de la galería: una carpeta de public/img por álbum (menos diario y admin).
// Lo usan /galeria/ (la lista) y /galeria/<album>/ (cada álbum).
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const IMG_DIR = './public/img';
const IGNORAR = new Set(['admin', 'diario']);

// "Fire and Drums" -> "fire-and-drums"
export const slugAlbum = (nombre) =>
    nombre.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export async function leerAlbumes() {
    const albumes = [];
    for (const el of fs.readdirSync(IMG_DIR, { withFileTypes: true })) {
        if (!el.isDirectory() || el.name.startsWith('.') || IGNORAR.has(el.name)) continue;
        const archivos = fs.readdirSync(path.join(IMG_DIR, el.name)).filter((a) => /\.(webp|jpe?g|png)$/i.test(a)).sort();
        if (archivos.length === 0) continue;
        const fotos = await Promise.all(archivos.map(async (a) => {
            const { width, height } = await sharp(path.join(IMG_DIR, el.name, a)).metadata();
            return { src: `/img/${encodeURIComponent(el.name)}/${encodeURIComponent(a)}`, width, height };
        }));
        albumes.push({ nombre: el.name, slug: slugAlbum(el.name), fotos, portada: fotos[0].src });
    }
    return albumes.sort((a, b) => a.nombre.localeCompare(b.nombre));
}
