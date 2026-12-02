# INFINITY.JS VS Code Extension – Installation

**Debugger extension for running and debugging INFINITY.JS applications in Visual Studio Code.**

| | |
|---|---|
| Version | 1.0.13 – see [CHANGELOG](https://github.com/Hervar77/infinity-vscode-extension/blob/main/CHANGELOG.md) |
| License | MIT (extension source code is open source) |
| Platforms | INFINITY.JS runtime on Windows x64 and Linux x64; VS Code 1.96 or newer |
| Source | <https://github.com/Hervar77/infinity-vscode-extension> |
| Documentation | <https://hervar77.github.io/infinity-js/> |

## Requirements

- Visual Studio Code 1.96 or newer
- INFINITY.JS runtime for Windows x64 or Linux x64 ([latest release](https://github.com/Hervar77/infinity-js/releases/latest))

## Install from VSIX

1. Open VS Code and the Extensions view (`Ctrl+Shift+X`).
2. Click the `…` menu at the top and choose **Install from VSIX…**.
3. Select `infinity-1.0.13.vsix` (in the INFINITY.JS release under `tools/vscode/`, or from the
   [extension releases](https://github.com/Hervar77/infinity-vscode-extension/releases)).
4. Reload VS Code if asked.

Command line alternative:

```
code --install-extension infinity-1.0.13.vsix
```

## Quick start

1. Open your INFINITY.JS application folder in VS Code (recommended: `bin/my-app` next to `bin/win-x64` and
   `bin/linux-x64`).
2. *Run → Add Configuration… → INFINITY* creates a `.vscode/launch.json`, for example:

   ```json
   {
     "type": "infinity",
     "request": "launch",
     "name": "INFINITY: Launch (win-x64)",
     "program": "${workspaceFolder}/js/main.js",
     "runtime": "${workspaceFolder}/../win-x64/infinity.exe"
   }
   ```

3. Set breakpoints in your `.ts` or `.js` files and press `F5`.

All launch and attach options are described in [README.md](README.md).

## Build from source

```bash
npm install
npm run compile    # TypeScript -> out/
npm run lint
npm run package    # creates infinity-<version>.vsix
```

To try changes, open this folder in VS Code and press `F5` (Extension Development Host).

## Troubleshooting

- **Breakpoints are not hit** – `"sourceMap": true` in `tsconfig.json`, recompile, `.js.map` files next to the `.js`
  files (or set `sourceMapFolder`).
- **Runtime not found** – set `runtime` to the absolute path of the executable; on Linux `chmod +x infinity`.
- **Could not connect to INFINITY debug port** – increase `timeout`, check that the port is free.

## Support

<https://github.com/Hervar77/infinity-vscode-extension/issues>
