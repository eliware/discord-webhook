# Release Notes

## 27.0.0 — 2026-12-27

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 27.0.0.

### Fixed

- Count leading and trailing whitespace in embed text limits.
- Validate HTTP retry dates for years before 100.
- Resolve cancelled requests when a custom fetch function ignores its abort signal.
- Clarify response body handling for 2xx responses.

## 26.0.0 — 2026-12-25

### Changed

- Accept valid HTTPS webhook URLs on Discord and custom hosts. Send requests to the configured host and path.
- Omit request details and response text from thrown errors.
- Upgrade `@eliware/common` and `@eliware/test` to 26.0.0.
