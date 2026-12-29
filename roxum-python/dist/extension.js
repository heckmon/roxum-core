// src/extension.ts
import * as roxum from "roxum";
function activate(context) {
  roxum.lsp.register({
    fileExtensions: ["py", "pyi"],
    install: "command -v ty >/dev/null 2>&1 || (wget -qO- https://astral.sh/ty/install.sh | sh)",
    command: "ty",
    args: ["server"],
    uninstall: "rm $(which ty)"
  });
}
function deactivate() {
}
export {
  activate,
  deactivate
};
