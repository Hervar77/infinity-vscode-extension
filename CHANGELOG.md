# Change Log

## [1.2.19]

### Changed
- `RegExp` values are shown as `/pattern/flags`; objects with more than 10,000 properties end with `... n more`
  (requires the updated MuJS library).
- A stop inside a native function (e.g. an exception in `JSON.parse` with "All Exceptions") shows the native call
  as a frame without source (`JSON.parse [native]`) and selects the calling script line, instead of trying to open a
  file called `native`.

### Fixed
- Nested values are shown down to the nesting limit of the runtime (8 levels, then `[...]`); the extension stopped at
  5 levels and showed deeper objects as empty and deeper arrays as `undefined`.

## [1.1.16]

### Added
- **New value types in the Variables view:** `Date` (shown as ISO time), `RegExp` (pattern), properties with
  getter/setter (`[getter/setter]`) and the remainder of arrays with more than 10,000 elements (`... n more`); they were
  shown as `undefined`. Requires a runtime with the updated MuJS library.
- **Errors** show their name and message (e.g. `TypeError: x is not a function`) and can be expanded to their own
  properties; before only `[error]`.

### Fixed
- Objects and arrays beyond the nesting limit of the runtime are shown as `[...]`; an array at that depth was listed
  character by character.

## [1.0.13]

### Fixed
- **Custom debug port:** `-port` and its value are now passed as separate arguments. Before, the runtime always
  listened on 9090 and launching with another `port` ran into the connection timeout.
- **Console output on Linux:** the first character of every line after the first was cut off. Line splitting now
  accepts both CR+LF and LF on every platform.
- **Console encoding:** output is decoded as UTF-8 on Linux (latin1 on Windows as before); multi-byte characters
  split across chunks stay intact.
- **Runtime environment:** the runtime is started with the environment of VS Code instead of an empty one
  (PATH, SystemRoot, locale settings and custom variables are now available to scripts).
- **Terminate in attach mode** now answers immediately instead of letting VS Code wait for its timeout.
- **Source maps:** mappings are cached instead of re-reading the `.map` file for every stack frame, and the source map
  consumer is released after use (memory growth during long sessions).
- **Source map lookup:** `.js.map` files are searched next to the `.js` files by default, then in `sourceFolder`
  (setting only `sourceFolder` broke TypeScript breakpoints for the standard `tsc` layout).
- Connection errors are now shown in the debug console.
- `args` uses a valid JSON schema type (no more warning in `launch.json`).

### Changed
- Removed the discontinued platforms osx-x64 and win-x86 from snippets, initial configurations and defaults.
- Defaults in the launch schema now match the actual behavior (`disableScriptCache`/`disableOpcodeCache`: `true`,
  `reportMemoryLeaks`: `false`).
- Repository, issue and homepage links point to GitHub; removed the unused
  `onDebugDynamicConfigurations` activation event.
- README rewritten (correct debug type `infinity`, option tables, attach and security notes); `doc/Info.md`
  documents the current JSON debug protocol.

## [1.0.12]

- Updated all npm dependencies to their latest versions (`@vscode/debugadapter`/`@vscode/debugprotocol` 1.68, `source-map` 0.7.6, TypeScript 6.0, ESLint 10, `@typescript-eslint` 8, `@vscode/vsce` 3.9).
- Migrated ESLint configuration to the flat-config format (`eslint.config.mjs`) required by ESLint 9+.
- Raised the minimum supported VS Code version to 1.96 and verified compatibility against the current API.
- Removed unused test scaffolding (`mocha`, `glob`, `@vscode/test-electron` and related types), clearing all known dependency vulnerabilities.
- No changes to debugger behavior.

## [1.0.11]

- **Breakpoints now work correctly**: Fixed file path translation to use relative paths matching INFINITY runtime expectations
- Removed duplicate response handling in configurationDone, threads, and disconnect requests
- Fixed TerminatedEvent suppression during intentional disconnects
- Improved connection state management and error handling
- Updated activation events for better VSCode compatibility (`onDebugResolve:infinity`, `onDebugDynamicConfigurations:infinity`)
- Migrated from deprecated `vsce` to `@vscode/vsce` and `vscode-test` to `@vscode/test-electron`
- Full compatibility with modern VSCode versions (tested with 1.109.0)

## [1.0.10]

- Development version with diagnostic logging (not released)


## [1.0.7]

- Fixed timing problem when starting the INFINITY runtime and connecing the debugger.


## [1.0.6]

- Fixed empty lines being swallowed in the debug console output.
- Fixed treatment of platform-dependant linebreaks.


## [1.0.5]

- Fixed debug console output buffering and made the debug console the default debugger output.


## [1.0.4]

- Fixed debug console output buffering. Fixed running INFINITY in a visual studio code integrated terminal.


## [1.0.3]

- Added the `consoleType` param for launching the runtime. The runtime will now be killed after the `timeout` when it
doesn't terminate properly after the debugger has been terminated.


## [1.0.2]

- Support for initial launch.json content, debugging without launch.json file, running without debugger.


## [1.0.1]

- Support for showing variable values and scopes.


## [1.0.0]

- Initial release. Support for breakpoints and breaking on exceptions. Support for launching the runtime in a visual studio code terminal session, as well as attaching to an external runtime.
