const { execFile } = require("child_process");

const ERROR_LINE = /^.*?: line (\d+): (.*)$/;

function parseCheckOutput(stderr) {
  return stderr
    .split(/\r?\n/)
    .map((text) => ERROR_LINE.exec(text))
    .filter(Boolean)
    .map((m) => ({ line: Number(m[1]), message: m[2] }));
}

function activate(context) {
  const vscode = require("vscode");
  const diagnostics = vscode.languages.createDiagnosticCollection("silver");
  let warned = false;

  function check(doc) {
    if (!doc.fileName.endsWith(".si")) return;
    const python = vscode.workspace.getConfiguration("silver", doc.uri).get("python");
    execFile(python, ["-m", "silver", "check", doc.fileName], { windowsHide: true }, (err, _stdout, stderr) => {
      const errors = parseCheckOutput(stderr);
      if (err && !errors.length) {
        diagnostics.delete(doc.uri);
        if (!warned) {
          warned = true;
          vscode.window.showWarningMessage(
            `Silver: could not run "${python} -m silver check". Install Silver or set silver.python to a Python that has it.`
          );
        }
        return;
      }
      diagnostics.set(
        doc.uri,
        errors.map(({ line, message }) => {
          const range = doc.lineAt(Math.min(line, doc.lineCount) - 1).range;
          return new vscode.Diagnostic(range, message, vscode.DiagnosticSeverity.Error);
        })
      );
    });
  }

  context.subscriptions.push(
    diagnostics,
    vscode.workspace.onDidOpenTextDocument(check),
    vscode.workspace.onDidSaveTextDocument(check),
    vscode.workspace.onDidCloseTextDocument((doc) => diagnostics.delete(doc.uri))
  );
  vscode.workspace.textDocuments.forEach(check);
}

module.exports = { activate, parseCheckOutput };
