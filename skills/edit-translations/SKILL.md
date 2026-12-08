---
name: edit-translations
description: Edit or add ES/EN text and keep both languages in sync. Use for any copy change, new UI label or language bug.
---

# Translations

- UI strings: `js/data/i18n.js` -> `TXT.es` and `TXT.en`. A key exists in BOTH or in none. Read with `T('key')`.
- Content strings: inside the data files as `{es, en}` objects.
- Spanish must use correct accents and no English leftovers (check chips/stack). Keep tech names untranslated.
- Language is global state `lang`; switching calls `setLang()` -> `renderAll()`, so any render function must read `lang` at call time, never cache it.
- Verify: toggle ES/EN in the title bar and scan every file.
