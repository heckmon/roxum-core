import * as roxum from "roxum";

export function activate(context: { subscriptions: { dispose(): void }[] }) {
  roxum.lsp.register({
    fileExtensions: ['py', 'pyi'],
    install: "command -v ty >/dev/null 2>&1 || apk add python3 && (wget -qO- https://astral.sh/ty/install.sh | sh)",
    command: "ty",
    args: ['server'],
    uninstall: "rm $(which ty)"
  })  
  
}

export function deactivate() {}