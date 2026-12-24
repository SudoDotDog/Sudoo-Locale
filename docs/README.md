# Sudoo-Locale

[![Continuous Integration](https://github.com/SudoDotDog/Sudoo-Locale/actions/workflows/ci.yml/badge.svg)](https://github.com/SudoDotDog/Sudoo-Locale/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/SudoDotDog/Sudoo-Locale/branch/main/graph/badge.svg)](https://codecov.io/gh/SudoDotDog/Sudoo-Locale)
[![npm version](https://badge.fury.io/js/%40sudoo%2Flocale.svg)](https://www.npmjs.com/package/@sudoo/locale)
[![downloads](https://img.shields.io/npm/dm/@sudoo/locale.svg)](https://www.npmjs.com/package/@sudoo/locale)

Locale Library

## Install

```sh
yarn add @sudoo/locale
# Or
npm install @sudoo/locale --save
```

## Locale identifiers

Version 2.1.0 adds these members to both enums.

| Member | IETF_LOCALE | POSIX_LOCALE |
| --- | --- | --- |
| `CHINESE_HONG_KONG` | `zh-HK` | `zh_HK` |
| `CHINESE_SINGAPORE` | `zh-SG` | `zh_SG` |
| `ENGLISH_AUSTRALIA` | `en-AU` | `en_AU` |
| `ENGLISH_INDIA` | `en-IN` | `en_IN` |
| `GERMAN_GERMANY` | `de-DE` | `de_DE` |
| `ITALIAN_ITALY` | `it-IT` | `it_IT` |
| `PORTUGUESE_BRAZIL` | `pt-BR` | `pt_BR` |
| `PORTUGUESE_PORTUGAL` | `pt-PT` | `pt_PT` |
| `SPANISH_LATIN_AMERICA` | `es-419` | `es_419` |

Region [419](https://unstats.un.org/unsd/methodology/m49/overview/) covers
Latin America and the Caribbean. Use `es-MX` or `es-ES` for country-specific
translations.

The verifiers check exact membership in their respective enums. Applications
choose which locales to publish. When upgrading from 2.0.0, add all nine
members to any exhaustive records keyed by these enums.

## Publish to npm

The [publish workflow](../.github/workflows/publish.yml) runs on `main`
when `package.json` changes. To retry a release, select **Publish npm package**
in GitHub Actions and run it on `main`. An existing npm version is skipped.
A registry failure stops the workflow.

After the workflow is on GitHub, configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)
in the settings for `@sudoo/locale`. Choose GitHub Actions, owner
`SudoDotDog`, repository `Sudoo-Locale` and filename `publish.yml`.
Leave the environment blank and enable direct publishing with `npm publish`.
No npm token or separate dist-tag permission is needed.

The [CI workflow](../.github/workflows/ci.yml) checks the project and packs
the compiled `app/` directory. Only the publish job can request an OIDC token.
It publishes the tested archive without running package scripts.
