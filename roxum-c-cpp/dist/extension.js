// src/extension.ts
import * as roxum from "roxum";
function activate(context) {
  roxum.lsp.register({
    fileExtensions: [
      "c",
      "h",
      "cc",
      "hh",
      "cpp",
      "hpp",
      "cxx",
      "hxx",
      "m",
      "mm"
    ],
    install: "command -v ccls >/dev/null 2>&1 || apk add --no-cache ccls musl-dev gcc",
    command: "ccls",
    args: [],
    uninstall: "apk del ccls"
  });
}
function deactivate() {
}
export {
  activate,
  deactivate
};
