---
name: next-intl-add-language
description: 'Add new language to a Next.js + next-intl application'
---

This is a guide to add a new language to a Next.js project using next-intl for internationalization,

- For i18n, the application uses next-intl.
- All translations are in the directory `./src/i18n/messages`.
- The UI component is `src/modules/ui/components/language-select.tsx`.
- Routing and middleware configuration are handled in:
  - `src/i18n/lib/routing.ts`
  - `src/proxy.ts`

When adding a new language:

- Translate all the content of `es.json` to the new language. The goal is to have all the JSON entries in the new language for a complete translation.
- Add the path in `routing.ts` and `proxy.ts`.
- Add the language to `language-select.tsx`.
