import path from 'node:path';
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import boundaries from 'eslint-plugin-boundaries';

/**
 * REGLAS DE ARQUITECTURA (plan maestro, sección 2).
 * `eslint-plugin-boundaries` resuelve cada import a su archivo real (alias @/ y rutas relativas),
 * así que '@/x', '../x' y './x' se evalúan igual. Si un import rompe la regla, `npm run check` falla.
 *
 *   core        -> (nada)                     Dominio puro: sin React, sin DOM, sin librerías.
 *   config      -> core
 *   ports       -> core
 *   adapters    -> core, ports, config
 *   state       -> core, ports, config
 *   components  -> core, config, state
 *   features    -> core, config, state, components   (y NUNCA otra feature)
 *   app         -> todo (composition root)
 */

/** APIs del navegador prohibidas en core/. Cualquier acceso a ellas rompe la pureza del dominio. */
const BROWSER_APIS = [
  'window', 'document', 'navigator', 'location', 'history',
  'localStorage', 'sessionStorage', 'indexedDB',
  'fetch', 'XMLHttpRequest', 'WebSocket', 'alert', 'confirm', 'prompt',
];

const CORE_PURITY_RULES = {
  'no-restricted-globals': [
    'error',
    ...BROWSER_APIS.map((name) => ({ name, message: 'core es dominio puro: no puede usar APIs del navegador.' })),
  ],
  // Evita el rodeo globalThis.window / self.localStorage / etc.
  'no-restricted-properties': [
    'error',
    ...['globalThis', 'self', 'global'].flatMap((object) =>
      BROWSER_APIS.map((property) => ({
        object,
        property,
        message: 'core es dominio puro: no puede usar APIs del navegador.',
      })),
    ),
  ],
  'no-restricted-imports': [
    'error',
    {
      patterns: [
        { group: ['react', 'react-dom', 'react/*', 'react-dom/*', 'zustand', 'zustand/*', 'zod'], message: 'core es dominio puro: sin librerías.' },
      ],
    },
  ],
};

const FEATURE_ALLOW = [
  'core', 'config', 'state', 'components', 'assets',
  // Solo su propia feature (misma captura `feature`); otra feature queda prohibida.
  ['features', { feature: '${from.feature}' }],
];

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'coverage', 'tools'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser } },
    plugins: { 'react-hooks': reactHooks },
    rules: { ...reactHooks.configs.recommended.rules },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      // Resolver propio (tools/eslint-resolver.cjs): resuelve '@/…' y rutas relativas a archivos reales.
      'import/resolver': { [path.resolve(import.meta.dirname, 'tools/eslint-resolver.cjs')]: {} },
      'boundaries/elements': [
        { type: 'core', pattern: 'src/core' },
        { type: 'config', pattern: 'src/config' },
        { type: 'ports', pattern: 'src/ports' },
        { type: 'adapters', pattern: 'src/adapters' },
        { type: 'state', pattern: 'src/state' },
        { type: 'components', pattern: 'src/components' },
        { type: 'features', pattern: 'src/features/*', capture: ['feature'] },
        { type: 'assets', pattern: 'src/assets' },
        { type: 'app', pattern: 'src/app' },
      ],
    },
    rules: {
      'boundaries/no-unknown': 'error',
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          message: '${file.type} no puede importar de ${dependency.type}. Ver reglas en eslint.config.js.',
          rules: [
            { from: 'core', allow: ['core'] },
            { from: 'config', allow: ['core', 'config'] },
            { from: 'ports', allow: ['core', 'ports'] },
            { from: 'adapters', allow: ['core', 'ports', 'config', 'adapters'] },
            { from: 'state', allow: ['core', 'ports', 'config', 'state'] },
            { from: 'components', allow: ['core', 'config', 'state', 'components', 'assets'] },
            { from: 'features', allow: FEATURE_ALLOW },
            { from: 'app', allow: ['core', 'config', 'ports', 'adapters', 'state', 'components', 'features', 'app', 'assets'] },
          ],
        },
      ],
    },
  },
  { files: ['src/core/**/*.{ts,tsx}'], rules: CORE_PURITY_RULES },
);
