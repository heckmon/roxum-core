## Roxum-python

Add python LSP support to the editor.
This extension installs the python3 package and the [ty](https://docs.astral.sh/ty/) language server in the alpine linux backend with the command:
```sh
apk add python3 && (wget -qO- https://astral.sh/ty/install.sh | sh)
```

### Uninstaling
Uninstaling the extension runs this command:
```sh
"rm $(which ty)"
```
This only removes the ty LSP sever, the python runtime stays installed.<br>
You can run `apk del python3` manually in order to remove the python installation manually.