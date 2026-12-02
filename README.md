# INFINITY.JS for Visual Studio Code

**Run and debug [INFINITY.JS](https://github.com/Hervar77/infinity-js) applications directly from Visual Studio Code.**

[![Latest release](https://img.shields.io/github/v/release/Hervar77/infinity-vscode-extension?label=release)](https://github.com/Hervar77/infinity-vscode-extension/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
![VS Code](https://img.shields.io/badge/VS%20Code-1.96%2B-007ACC)
![Platforms](https://img.shields.io/badge/platforms-Windows%20x64%20%7C%20Linux%20x64-lightgrey)

📖 **Documentation:** [hervar77.github.io/infinity-js](https://hervar77.github.io/infinity-js/) ·
⬇️ **Download:** [latest release](https://github.com/Hervar77/infinity-vscode-extension/releases/latest) ·
⚙️ **Runtime:** [INFINITY.JS](https://github.com/Hervar77/infinity-js)

Current version: **1.0.13** – see [CHANGELOG.md](CHANGELOG.md).

---

## Features

- Debugging of JavaScript and TypeScript (via source maps) applications.
- Breakpoints, `debugger` statements, pause, step in / over / out and break on exceptions.
- Call stack, threads and variables (local and global scope).
- Launch the INFINITY.JS runtime from VS Code – with or without debugging – and see its output in the debug console.
- Attach to an INFINITY.JS runtime that was started with `-debug`, also on another machine.

## Requirements

- Visual Studio Code 1.96 or newer.
- The INFINITY.JS runtime for Windows x64 or Linux x64 –
  [latest release](https://github.com/Hervar77/infinity-js/releases/latest).

## Installation

The extension is shipped with the INFINITY.JS release as `tools/vscode/infinity-<version>.vsix` and is also
available from the [releases of this repository](https://github.com/Hervar77/infinity-vscode-extension/releases).

1. Open the Extensions view (`Ctrl+Shift+X`).
2. Open the `…` menu and choose **Install from VSIX…**.
3. Select the `.vsix` file and reload VS Code if asked.

Or from the command line: `code --install-extension infinity-<version>.vsix`

## Project structure

Most launch options are detected automatically when your application lives next to the runtime folders, inside
INFINITY.JS's `bin` folder, and you open the application folder (`my-app`) as workspace in VS Code:

```
bin/
  linux-x64/
  win-x64/
  resources/          infinity.d.ts
  my-app/             <- workspace folder
    ts/main.ts        TypeScript sources
    js/main.js        compiled JavaScript (+ main.js.map)
    tsconfig.json
```

For TypeScript set `"sourceMap": true` in your `tsconfig.json`. The debugger needs the `.js.map` files to map
breakpoints in `.ts` files to the compiled JavaScript running in the runtime.

## Launching INFINITY.JS from VS Code

Add a configuration to `.vscode/launch.json` (*Run → Add Configuration… → INFINITY*).

| Attribute | Description | Default |
|---|---|---|
| `type` | Must be `infinity`. | |
| `request` | Must be `launch`. | |
| `name` | Name shown in the debug view. | |
| `program` | Absolute path to the main **JavaScript** file (also for TypeScript projects). | `${workspaceFolder}/js/main.js` |
| `args` | Array of additional command line arguments for the runtime / your program. | `[]` |
| `runtime` | Absolute path to the runtime executable. | `<workspace>/../win-x64/infinity.exe` or `<workspace>/../linux-x64/infinity` |
| `noDebug` | Start without debugging (just run the program). | `false` |
| `port` | Debug port of the runtime. | `9090` |
| `timeout` | Milliseconds to wait for the connection to the runtime. | `5000` |
| `console` | Show the runtime's console output in the debug console. | `true` |
| `disableScriptCache` | Start the runtime with `-disableScriptCache` (always disabled while debugging). | `true` |
| `disableOpcodeCache` | Start the runtime with `-disableOpcodeCache`. | `true` |
| `reportMemoryLeaks` | Start the runtime with `-reportMemoryLeaks`. | `false` |
| `sourceFolder` | Folder with the TypeScript sources. Only needed if it is not detected from the source maps. | detected |
| `sourceMapFolder` | Folder with the `.js.map` files. Only needed if they are not next to the `.js` files. | folder of `program` |
| `noSourceMaps` | Set to `true` for JavaScript-only projects without source maps. | `false` |

Basic example:

```json
{
    "type": "infinity",
    "request": "launch",
    "name": "INFINITY: Launch",
    "program": "${workspaceFolder}/js/main.js"
}
```

Complete example:

```json
{
    "type": "infinity",
    "request": "launch",
    "name": "INFINITY: Launch with custom runtime",
    "program": "${workspaceFolder}/js/main.js",
    "runtime": "/opt/infinity/linux-x64/infinity",
    "args": ["-disableLogFile"],
    "port": 9091,
    "timeout": 10000,
    "sourceFolder": "${workspaceFolder}/ts",
    "sourceMapFolder": "${workspaceFolder}/js"
}
```

JavaScript-only project:

```json
{
    "type": "infinity",
    "request": "launch",
    "name": "INFINITY: Launch (JavaScript)",
    "program": "${workspaceFolder}/main.js",
    "noSourceMaps": true
}
```

## Attaching to a running INFINITY.JS runtime

Start the runtime with the debug server, e.g. `infinity -console -debug -port 9090 ../my-app/js/main.js` (add
`-paused` to stop before the first line), then attach:

| Attribute | Description | Default |
|---|---|---|
| `type` | Must be `infinity`. | |
| `request` | Must be `attach`. | |
| `name` | Name shown in the debug view. | |
| `program` | Absolute path to the local copy of the main JavaScript file. | `${workspaceFolder}/js/main.js` |
| `host` | Host name or IP address of the runtime. | `localhost` |
| `port` | Debug port of the runtime. | `9090` |
| `timeout` | Milliseconds to wait for the connection. | `5000` |
| `sourceFolder`, `sourceMapFolder`, `noSourceMaps` | As for `launch`. | |

```json
{
    "type": "infinity",
    "request": "attach",
    "name": "INFINITY: Attach (server.local:9091)",
    "program": "${workspaceFolder}/js/main.js",
    "host": "server.local",
    "port": 9091
}
```

Stopping an attached session disconnects the debugger; the runtime keeps running.

> **Security:** the debug port has no authentication. Only use `-debug` in development environments and never expose
> the port to untrusted networks – use an SSH tunnel for remote debugging.

## Troubleshooting

- **Breakpoints are not hit (TypeScript)** – check `"sourceMap": true` in `tsconfig.json`, recompile and make sure the
  `.js.map` files are next to the `.js` files (or set `sourceMapFolder`).
- **"Could not connect to INFINITY debug port"** – the runtime did not open the debug port in time. Increase
  `timeout`, check that the port is free and, for attach, that the runtime was started with `-debug`.
- **Runtime not found** – set `runtime` to the absolute path of `infinity.exe` / `infinity`. On Linux make it
  executable (`chmod +x infinity`).

## Development

```bash
npm install
npm run compile    # TypeScript -> out/
npm run lint
npm run package    # builds infinity-<version>.vsix
```

Press `F5` in this folder to start an Extension Development Host. Notes on the debug protocol: [doc/Info.md](doc/Info.md).

## Platforms

| Platform | Status |
|---|---|
| Windows x64 | Supported |
| Linux x64 | Supported |

The extension itself runs wherever VS Code runs; the platforms above are those of the INFINITY.JS runtime it launches.
Remote debugging via `attach` works from any VS Code installation.

## License

The extension is open source under the [MIT License](LICENSE). The INFINITY.JS runtime binaries are free to use
under the MIT License as well, see the [INFINITY.JS repository](https://github.com/Hervar77/infinity-js).

## Support

Questions and bug reports: [GitHub issues](https://github.com/Hervar77/infinity-vscode-extension/issues). Please
report security problems privately as described in the
[INFINITY.JS security policy](https://github.com/Hervar77/infinity-js/blob/main/SECURITY.md).

## Credits

Created and maintained by **Tobias Frie**.
