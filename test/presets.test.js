import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';

import { ESLint } from 'eslint';

const root = path.resolve(import.meta.dirname, '..');
const fixtures = path.join(root, 'test', 'fixtures');

const cases = [
  {
    name: 'base reports its rules',
    preset: 'base',
    file: 'violations.js',
    expected: [
      'curly',
      'eqeqeq',
      'no-debugger',
      'no-duplicate-imports',
      'no-throw-literal',
      'no-unused-vars',
      'no-var',
      'object-shorthand',
      'perfectionist/sort-imports',
      'perfectionist/sort-named-imports',
      'prefer-const',
    ],
  },
  {
    name: 'base accepts conforming code',
    preset: 'base',
    file: 'clean.js',
    expected: [],
  },
  {
    name: 'typescript reports its rules',
    preset: 'typescript',
    file: 'violations.ts',
    expected: [
      '@typescript-eslint/consistent-type-definitions',
      '@typescript-eslint/consistent-type-exports',
      '@typescript-eslint/consistent-type-imports',
      '@typescript-eslint/naming-convention',
      '@typescript-eslint/no-non-null-assertion',
      '@typescript-eslint/no-unused-vars',
      '@typescript-eslint/non-nullable-type-assertion-style',
      '@typescript-eslint/only-throw-error',
      '@typescript-eslint/restrict-template-expressions',
      '@typescript-eslint/switch-exhaustiveness-check',
      'perfectionist/sort-named-imports',
    ],
  },
  {
    name: 'typescript rejects inline-only type imports',
    preset: 'typescript',
    file: 'import-type-side-effects.ts',
    expected: ['@typescript-eslint/no-import-type-side-effects'],
  },
  {
    name: 'typescript rejects default-allowed interpolation types',
    preset: 'typescript',
    file: 'template-error.ts',
    expected: ['@typescript-eslint/restrict-template-expressions'],
  },
  {
    name: 'typescript accepts conforming code',
    preset: 'typescript',
    file: 'clean.ts',
    expected: [],
  },
];

for (const { name, preset, file, expected } of cases) {
  test(name, async () => {
    const eslint = new ESLint({
      cwd: root,
      overrideConfigFile: path.join(fixtures, preset, 'eslint.config.js'),
    });

    const [result] = await eslint.lintFiles([path.join(fixtures, preset, file)]);

    const reported = new Set(result.messages.map((message) => message.ruleId ?? message.message));
    assert.deepEqual([...reported].sort(), expected);
    assert.ok(result.messages.every((message) => message.severity === 2));
  });
}

test('typescript fixes type imports into separate import type statements', async () => {
  const eslint = new ESLint({
    cwd: root,
    fix: true,
    overrideConfigFile: path.join(fixtures, 'typescript', 'eslint.config.js'),
  });

  const [result] = await eslint.lintFiles([path.join(fixtures, 'typescript', 'violations.ts')]);

  assert.match(result.output ?? '', /^import type \{\s*Shape\s*\} from '\.\/shape\.js';$/m);
  assert.ok(!result.messages.some((message) => message.ruleId === 'no-duplicate-imports'));
});
