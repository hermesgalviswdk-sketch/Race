/**
 * Resolver de imports para eslint-plugin-boundaries.
 * Convierte '@/algo' y rutas relativas en rutas reales de archivo, para que las reglas de capas
 * evalúen '@/x', '../x' y './x' exactamente igual. Sin dependencias: JS puro.
 */
const fs = require('node:fs');
const path = require('node:path');

const SRC = path.resolve(__dirname, '..', 'src');
const EXTENSIONS = ['.ts', '.tsx', '.js', '.json'];

function tryFile(base) {
  for (const ext of ['', ...EXTENSIONS]) {
    const file = base + ext;
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  }
  for (const ext of EXTENSIONS) {
    const index = path.join(base, 'index' + ext);
    if (fs.existsSync(index)) return index;
  }
  return null;
}

exports.interfaceVersion = 2;

exports.resolve = (source, file) => {
  let base = null;
  if (source.startsWith('@/')) base = path.join(SRC, source.slice(2));
  else if (source.startsWith('.')) base = path.resolve(path.dirname(file), source);
  if (!base) return { found: false }; // paquete externo (react, zod…)
  const resolved = tryFile(base);
  return resolved ? { found: true, path: resolved } : { found: false };
};
