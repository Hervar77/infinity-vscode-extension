# Info

Notes for working on this extension.

## INFINITY debug port

Start the runtime with the debug server:

```
infinity -console -debug -port 9090 -paused ../app/js/main.js
```

- `-debug` opens the TCP debug server (default port 9090, no authentication) and disables the script cache.
- `-port <n>` sets the port. Switch and value must be **separate** arguments.
- `-paused` stops before the first line until the debugger sends `continue`.

Runtime side of the protocol: `Infinity.Script.Debugger.pas` (engine source, not public).

## Message format

Every message in both directions is framed as:

```
<length as 8 hex digits>\r\n<JSON>\r\n
```

### Requests (extension → runtime)

```json
{ "id": 1, "request": "setBreakpoints", "params": [{ "file": "services/users.js", "line": 12 }] }
```

| Request | Params | Description |
|---|---|---|
| `continue` | – | Continue execution (only while paused) |
| `pause` | – | Pause execution |
| `stepIn`, `stepOut`, `stepOver` | – | Stepping (only while paused) |
| `terminate` | – | Terminate the runtime |
| `setBreakpoints` | `[{file, line}]` | Set the breakpoints of a file (paths relative to the main script, forward slashes) |
| `delBreakpoints` | – | Delete breakpoints |
| `stopOnExceptions` | `true` / `false` | Break on exceptions |
| `threads` | – | List of threads (`id`, `type`, `file`, `debug`) |
| `stacktrace` | – | Call stack of the paused thread (`file`, `line`, `function`) |
| `scopes` | – | Variables of the paused thread (local … global) |

Request names are case-insensitive.

### Responses (runtime → extension)

```json
{ "id": 1, "response": "ok" }
{ "id": 1, "error": "Invalid debugger state" }
```

### Events (runtime → extension)

| Event | Body |
|---|---|
| `connected` | – (sent right after the TCP connection is accepted) |
| `stopped` | `reason`: `initialized`, `pause`, `stepIn`, `stepOut`, `stepOver`, `breakpoint`, `exception` (+ `text`), `debug` (`debugger` statement), `terminate`, `unknown`; `threadId` |
| `disconnected` | – (script finished, runtime terminates) |

## CHANGELOG.md

Follow [Keep a Changelog](https://keepachangelog.com/).
