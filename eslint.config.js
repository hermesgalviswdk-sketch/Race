import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';

/**
 * REGLAS DE ARQUITECTURA (docs/spec.md y plan maestro, sección 2).
 * Cada capa solo puede importar de las capas permitidas. Si un import rompe la regla, `npm run check` falla.
 *
 *   core        -> (nada)                     Dominio puro, sin React ni DOM ni librerías.
 *   config      -> core
 *   ports       -> core
 *   adapters    -> core, ports, config
 *   state       -> core, ports, config
 *   components  -> core, config, state
 *   features    -> core, config, state, components   (y NUNCA otra feature)
 *   app         -> todo (composition root)
 */
const ALL_LAYERS = ['core', 'config', 'ports', 'adapters', 'state', 'components', 'features', 'app'];

function forbid(layers, extra = []) {
  return {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          ...layers.map((layer) => ({
            group: [`@/${layer}`, `@/${layer}/**`],
            message: `Esta capa no puede importar de "${layer}". Ver reglas en eslint.config.js.`,
          })),
          ...extra,
        ],
      },
    ],
  };
}

const allExcept = (...allowed) => ALL_LAYERS.filter((l) => !allowed.includes(l));

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'coverage'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser } },
    plugins: { 'react-hooks': reactHooks },
    rules: { ...reactHooks.configs.recommended.rules },
  },
  {
    files: ['src/core/**/*.{ts,tsx}'],
    rules: forbid(allExcept('core'), [
      { group: ['react', 'react-dom', 'react/*', 'zustand', 'zod'], message: 'core es dominio puro: sin librerías.' },
      { group: ['../../*'], message: 'core no puede salir de su carpeta con imports relativos.' },
    ]),
  },
  { files: ['src/config/**/*.{ts,tsx}'], rules: forbid(allExcept('core', 'config')) },
  { files: ['src/ports/**/*.{ts,tsx}'], rules: forbid(allExcept('core', 'ports')) },
  { files: ['src/adapters/**/*.{ts,tsx}'], rules: forbid(allExcept('core', 'ports', 'config', 'adapters')) },
  { files: ['src/state/**/*.{ts,tsx}'], rules: forbid(allExcept('core', 'ports', 'config', 'state')) },
  { files: ['src/components/**/*.{ts,tsx}'], rules: forbid(allExcept('core', 'config', 'state', 'components')) },
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: forbid(allExcept('core', 'config', 'state', 'components', 'features'), [
      { group: ['@/features/**', '**/features/*/**'], message: 'Una feature no puede importar de otra feature.' },
    ]),
  },
);
