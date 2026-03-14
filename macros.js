module.exports = {

  sectionHeader: (vscode, editor) => {
    const doc = editor.document;
    const lineNum = editor.selection.active.line;
    const line = doc.lineAt(lineNum);
    const text = line.text;
    const trimmed = text.trim();

    // Stage 4: hash box -> plain text (strip everything)
    const closedMatch = trimmed.match(/^# (.*) #$/);
    if (closedMatch && lineNum > 0 && lineNum + 1 < doc.lineCount) {
      const prevLine = doc.lineAt(lineNum - 1);
      const nextLine = doc.lineAt(lineNum + 1);
      if (/^#+$/.test(prevLine.text.trim()) && /^#+$/.test(nextLine.text.trim())) {
        const inner = closedMatch[1];
        const range = new vscode.Range(prevLine.range.start, nextLine.range.end);
        editor.edit(eb => eb.replace(range, inner));
        return;
      }
    }

    // Stage 3: "# text #" + dashes -> hash box
    if (closedMatch && lineNum + 1 < doc.lineCount) {
      const nextLine = doc.lineAt(lineNum + 1);
      if (/^#-+#$/.test(nextLine.text.trim())) {
        const header = `# ${closedMatch[1]} #`;
        const hashLine = '#'.repeat(header.length);
        const range = new vscode.Range(line.range.start, nextLine.range.end);
        editor.edit(eb => eb.replace(range, `${hashLine}\n${header}\n${hashLine}`)).then(() => {
          const pos = new vscode.Position(lineNum + 1, 2 + closedMatch[1].length);
          editor.selection = new vscode.Selection(pos, pos);
        });
        return;
      }
    }

    // Stage 2: "# text #" -> add dashes below
    if (closedMatch) {
      const dashes = '#' + '-'.repeat(trimmed.length - 2) + '#';
      editor.edit(eb => eb.insert(line.range.end, '\n' + dashes));
      return;
    }

    // Stage 1: "# text" -> "# text #"
    if (trimmed.startsWith('# ')) {
      editor.edit(eb => eb.insert(line.range.end, ' #')).then(() => {
        const pos = new vscode.Position(lineNum, line.text.length);
        editor.selection = new vscode.Selection(pos, pos);
      });
      return;
    }

    // Stage 0: plain text -> "# text"
    editor.edit(eb => eb.insert(line.range.start, '# ')).then(() => {
      const pos = new vscode.Position(lineNum, line.text.length + 2);
      editor.selection = new vscode.Selection(pos, pos);
    });
  },

};
