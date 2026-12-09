# Change Log

All notable changes to the "spsh" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [2.0.0]

- New Silver syntax: `struct`, `import`, `export`, `{ ... }` data, `Person { ... }` instances, `=` formulas and typed fields with spaces in names.
- Removed the old syntax (`< Person: >`, `Person[a=1 | b=2]`, `=>`, `Person.field`).
- Error squiggles from `python -m silver check` on open and save, with the `silver.python` setting.

## [1.0.0]

- Initial release