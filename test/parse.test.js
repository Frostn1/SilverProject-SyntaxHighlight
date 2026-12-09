const assert = require("assert");
const { parseCheckOutput } = require("../extension");

assert.deepStrictEqual(parseCheckOutput(""), []);

assert.deepStrictEqual(parseCheckOutput("a.si: line 3: unknown struct `Nope`\n"), [
  { line: 3, message: "unknown struct `Nope`" },
]);

assert.deepStrictEqual(
  parseCheckOutput("C:\\my dir\\a.si: line 12: `x` is not a key: it is: odd\r\nb.si: line 1: missing `}`\r\n"),
  [
    { line: 12, message: "`x` is not a key: it is: odd" },
    { line: 1, message: "missing `}`" },
  ]
);

assert.deepStrictEqual(parseCheckOutput("/usr/bin/python: No module named silver\n"), []);

console.log("parse.test.js ok");
