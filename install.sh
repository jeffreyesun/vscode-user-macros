#!/usr/bin/env bash
set -e

# Load nvm if available
if [ -f "$HOME/.nvm/nvm.sh" ]; then
  source "$HOME/.nvm/nvm.sh"
fi

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Package the extension
cd "$REPO_DIR"
npx --yes @vscode/vsce package --allow-missing-repository --skip-license

# Install the VSIX
code --install-extension user-macros-0.0.1.vsix

# Copy macros file if not already present
if [ ! -f "$HOME/.vscode-macros.js" ]; then
  cp "$REPO_DIR/macros.js" "$HOME/.vscode-macros.js"
  echo "Copied macros.js to ~/.vscode-macros.js"
else
  echo "~/.vscode-macros.js already exists — not overwritten. Merge manually if needed."
fi

echo ""
echo "Done. Reload VSCode window to activate."
