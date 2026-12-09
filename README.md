# Silver syntax highlight

VS Code support for [Silver](https://github.com/Frostn1/Silver-Project) `.si` files: syntax highlighting and error squiggles.

```
// comment
import "shapes.si"
struct Person {
    first name: Text,
    last name,
    age: Number = CurrentYear - year of birth,
    year of birth,
}
{
    "CurrentYear": 2022,
    "John": Person { first name: "John", last name: "Doe", year of birth: 1998 },
    "Years": [CurrentYear, 2023],
    ano: true,
}
export json, yaml, raw, base, ts, schema, pydantic
```

It colors comments, strings, numbers, `true`/`false`, the keywords `struct`, `import` and `export`, struct names, field types, `=` formulas and export formats.

## Error squiggles

When you open or save a `.si` file, the extension runs `python -m silver check <file>` and underlines the line of each error it reports. The squiggles clear when the file is fixed. Silver has to be installed in the Python you use, otherwise you get one warning and no squiggles.

| Setting | Default | |
| --- | --- | --- |
| `silver.python` | `python` | Python executable that runs `python -m silver check`. Point it at a virtualenv's `python` if Silver lives there. |

## Install

Download `silver-syntax.vsix` from this repo and run:

```
code --install-extension silver-syntax.vsix
```

## Test

```
node test/parse.test.js
```
