const vscode = require('vscode');
const path = require('path');
const os = require('os');
const fs = require('fs');

function activate(context) {
  const config = vscode.workspace.getConfiguration('userMacros');
  const macrosPath = config.get('path') || path.join(os.homedir(), '.vscode-macros.js');

  if (!fs.existsSync(macrosPath)) {
    vscode.window.showWarningMessage(`user-macros: no macros file found at ${macrosPath}`);
    return;
  }

  let macros;
  try {
    macros = require(macrosPath);
  } catch (e) {
    vscode.window.showErrorMessage(`user-macros: failed to load ${macrosPath}: ${e.message}`);
    return;
  }

  for (const [name, fn] of Object.entries(macros)) {
    const cmd = vscode.commands.registerCommand(`user-macros.${name}`, () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) return;
      try {
        fn(vscode, editor, editor.document);
      } catch (e) {
        vscode.window.showErrorMessage(`user-macros.${name} error: ${e.message}`);
      }
    });
    context.subscriptions.push(cmd);
  }
}

module.exports = { activate };
