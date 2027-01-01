## Roxum-C-CPP

Add C/C++ LSP support and the C developer utilities to the editor.
This extension installs the [ccls](https://github.com/MaskRay/ccls) language server in the alpine linux backend with the command:
```sh
apk add ccls musl-dev build-base linux-headers
```

### Uninstalling
On uninstalling, the extension calls this command:
```sh
apk del ccls
```
This only removes the LSP server. If you want to remove the entire C development utilities, run:
```sh
apk del musl-dev build-base linux-headers
```