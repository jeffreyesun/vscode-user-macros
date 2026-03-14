# vscode-user-macros

A minimal VSCode extension that lets you define personal macros in a plain JavaScript file (`~/.vscode-macros.js`) without packaging or publishing anything.

## How it works

- The extension loads `~/.vscode-macros.js` on startup
- Each exported function is registered as the VSCode command `user-macros.<name>`
- You bind keys to those commands in your `keybindings.json` as normal
- To add a macro: edit `~/.vscode-macros.js`, then reload the window (`Ctrl+Shift+P` → "Developer: Reload Window")

The extension only needs to be installed once per machine.

## Setup

**Requirements:** Node.js (via nvm recommended), VSCode with the `code` CLI available.

```bash
bash install.sh
```

This will:
1. Package the extension as a `.vsix`
2. Install it via `code --install-extension`
3. Copy `macros.js` to `~/.vscode-macros.js` (only if that file doesn't already exist)

Then add keybindings in VSCode (`Ctrl+Shift+P` → "Open Keyboard Shortcuts (JSON)"):

```json
{
  "key": "ctrl+shift+3",
  "command": "user-macros.sectionHeader",
  "when": "editorTextFocus"
}
```

Finally, reload the VSCode window.

## Adding macros

Edit `~/.vscode-macros.js`. Each entry is a function receiving `(vscode, editor)`:

```js
module.exports = {
  myMacro: (vscode, editor) => {
    const line = editor.document.lineAt(editor.selection.active.line);
    // ... transform text, move cursor, etc.
  },
};
```

Then reload the window. Add a keybinding pointing to `user-macros.myMacro`.

## Included macro: `sectionHeader`

Cycles a line through comment header styles on repeated triggers:

```
example_text          (stage 0: plain text)
# example_text        (stage 1: after first trigger)
# example_text #      (stage 2: after second trigger)
# example_text #      (stage 3: after third trigger)
#--------------#
################      (stage 4: after fourth trigger)
# example_text #
################
example_text          (stage 5: back to plain text)
```

Bound to `Ctrl+Shift+3` by default.
