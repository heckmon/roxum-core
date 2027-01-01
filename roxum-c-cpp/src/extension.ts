import * as roxum from "roxum";

export function activate(context: { subscriptions: { dispose(): void }[] }) {
  roxum.lsp.register({
    fileExtensions: [
      "c", "h",
      "cc", "hh",
      "cpp", "hpp",
      "cxx", "hxx",
      "m", "mm"
    ],
    install: "command -v ccls >/dev/null 2>&1 || apk add ccls musl-dev build-base linux-headers",
    command: "ccls",
    args: [],
    uninstall: "apk del ccls"
  })
}

export function deactivate() {}
