# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-11

### Breaking changes

- _(typescript)_ Enable `@typescript-eslint/consistent-type-exports` and `@typescript-eslint/no-import-type-side-effects` as errors in `@hakula139/eslint-config/typescript`. Update type-only exports to use `export type` and convert inline-only `import { type ... }` statements to top-level `import type` statements (`eslint --fix` handles both) ([#32](https://github.com/hakulab/eslint-config/pull/32)).

[2.0.0]: https://github.com/hakulab/eslint-config/compare/v1.0.1...v2.0.0

## [1.0.1] - 2026-11-23

### Changed

- Repository, homepage, bug-tracker, and documentation links now point to `hakulab/eslint-config`.

[1.0.1]: https://github.com/hakulab/eslint-config/compare/v1.0.0...v1.0.1

## [1.0.0] - 2026-11-14

### Added

- Base flat config with ESLint's recommended rules, strict equality, required braces, unused-binding exceptions, and sorted imports ([#1](https://github.com/hakulab/eslint-config/pull/1)).
- TypeScript flat config with type-aware strict and stylistic rules, PascalCase type names, separate type imports, exhaustive switches, and template interpolation limited to strings and numbers ([#1](https://github.com/hakulab/eslint-config/pull/1), [#3](https://github.com/hakulab/eslint-config/pull/3)).

[1.0.0]: https://github.com/hakulab/eslint-config/releases/tag/v1.0.0
