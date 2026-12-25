# Release Notes

## 26.0.0 — 2026-12-25

### Changed

- Accept valid HTTPS webhook URLs for Discord and custom endpoints.
- Send requests to the configured host and path, and document custom HTTPS endpoints.
- Omit request error text and response text from thrown errors.
- Upgrade `@eliware/common` and `@eliware/test` to 26.0.0.
- Set package and directive versions to 26.0.0 and 26.0.

## 25.0.1 — 2026-12-22

### Fixed

- Correct RFC 850 retry dates at the 50-year boundary.

### Security

- Require @eliware/common 25.0.1 for credential redaction.

## 25.0.0 — 2026-12-22

### Fixed

- Reject invalid HTTP retry dates that the date parser normalizes.
- Ignore `wait` and `thread_id` URL values when the corresponding options are missing.

### Changed

- Upgrade @eliware/common and @eliware/test to 25.0.0.
- Limit platform guidance to Enterprise Linux.

## 24.0.0 — 2026-12-18

### Changed

- Upgrade @eliware/common and @eliware/test to 24.0.0.
- Remove the explicit `files` property from `DiscordMessage`. The package does not upload files.

## 23.0.0 — 2026-12-18

### Changed

- Upgrade @eliware/common and @eliware/test to 23.0.0.

## 21.0.0 — 2026-12-18

### Changed

- Upgrade @eliware/common and @eliware/test to 21.0.0.

## 20.1.0 — 2026-12-17

### Changed

- Upgrade @eliware/common and @eliware/test to 20.1.0.
- Refresh npm dependencies.

## 19.2.0 — 2026-12-16

### Changed

- Require `@eliware/common` 19.2.0 for the public logger type.

### Fixed

- Fix request timeouts for values above 2147483647 milliseconds.

## 19.0.0 — 2026-12-12

### Changed

- Update package metadata with the approved description and keywords.
- Clarify that custom fetch failures pass values other than `Error` objects through unchanged.
- Upgrade the public logger type dependency to `@eliware/common` 19.0.0.

## 18.0.0 — 2026-12-11

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 18.0.0, refresh npm dependencies, and set package and directive versions to 18.0.0 and 18.0.

## 17.0.0 — 2026-12-04

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 17.0.0, refresh npm dependencies, and set package and directive versions to 17.0.0 and 17.0.
- Count Unicode code points for message content and embed text.
- Exclude leading and trailing whitespace when you count embed text for limits.
- Separate URL validation, payload checks, and response handling into focused modules.
- Document shell commands and versioned webhook URL paths.

### Fixed

- Reject whitespace-only message content before making a request.

### Breaking changes

- Require TypeScript callers to pass request options to `sendMessage`.

### Migration

- Pass an options object with a `body` field to `sendMessage`.

## 16.0.0 — 2026-12-01

### Changed

- Replace `@eliware/log` with `@eliware/common` 16 and upgrade `@eliware/test` to 16.
- Import logger types from `@eliware/common/log` and preserve the public `WebhookLogger` type.
- Set the package version to 16.0.0 and the directive version to 16.0.
- Refresh the npm dependency tree and use default exports for internal source modules.
- Keep named exports from the package entry point and preserve the public JavaScript API.
- Split webhook URL checks and HTTP date validation into focused modules.
- Update logger setup guidance to use `@eliware/common/log` for applications and libraries.
- Update the example to read `DISCORD_WEBHOOK` and correct the request-count description.
- Remove internal release procedures from the README and tighten environment-file ignore rules.

### Migration

- Install `@eliware/common` directly and import `createLogger` from `@eliware/common/log`.

## 15.0.1 — 2026-10-26

### Changed

- Set the package version to 15.0.1.
- Upgrade `@eliware/log` and `@eliware/test` to 15.0.1.
- Refresh the npm dependency tree.
- Split HTTP error handling and embed shape checks into focused modules.
- Split request abort control, abortable body reads, and retry date formats into focused modules.

### Fixed

- Enforce request timeouts while reading HTTP error and rate-limit response bodies.

## 15.0.0 — 2026-10-21

### Breaking changes

- Accept only HTTPS URLs on `discord.com` with a supported Discord webhook API path. Other hosts and URL paths fail validation.

### Migration

- Replace custom hosts or unsupported URL paths with the HTTPS webhook URL that Discord generated for the webhook.

### Added

- Accept HTTP-date values in the `Retry-After` response header.
- Validate custom `fetchFn` values before sending a request.

### Changed

- Set the package and directive specification versions to 15.0.0 and 15.0.
- Upgrade `@eliware/log` and `@eliware/test` to v15.
- Refresh the npm dependency tree to current releases.
- Accept webhook URLs only on `discord.com` with the Discord webhook API path.
- Accept webhook path segments with unrecognized values and reject encoded path separators.
- Make `sendMessage` parameters optional in the TypeScript declaration.
- Document how to read the response body and describe URL and timeout behavior.
- Split embed validation, text counting, query options, response body reading, and retry parsing into focused modules.

### Fixed

- Validate webhook message bodies and retry ranges before requests.
- Keep request cancellation and fetch checks in agreement.
- Parse retry delays from seconds, HTTP dates, or the response body.
- Keep request timeouts active while the package reads HTTP error bodies.

## 14.0.0 — 2026-10-21

### Added

- Add `@eliware/log` 14 as a runtime dependency and add an optional `logger` option to `sendMessage`.
- Write structured request, response, retry, and failure events at the seven supported log levels.
- Keep webhook URLs, message bodies, credentials, and raw error text out of library log records.

### Changed

- Set the package version to 14.0.0 and the directive version to 14.0.
- Align repository guidance with Convention v14.
- Upgrade `@eliware/test` to v14 and refresh the npm dependency tree.
- Expand end-user guides with API types, logger events, custom fetch behavior, cancellation, and request details.
- Document direct logger dependencies for application and library consumers.

## 13.0.0 — 2026-10-19

### Added

- Reject empty message bodies before a network request.
- Validate content types, embed and field shapes, and Discord text limits before each request.
- Check combined embed text across the full message.
- Retry only HTTP 429 responses, with `maxRetries` retries at most.
- Document setup, options, payload checks, rate limits, timeouts, cancellation, and common errors.
- Add a runnable example for the current package version.

### Fixed

- Require HTTPS for webhook URLs because each URL contains a secret token.
- Require the options argument in the TypeScript declaration for `sendMessage`.

### Changed

- Move `threadName` into the JSON body as `thread_name`. Keep `threadId` in the `thread_id` query value.
- Honor Discord's full rate-limit interval when it exceeds `timeoutMs`.
- Keep request timeouts active while the package reads rate-limit and HTTP error bodies.
- Return `Rate limit retry count exceeded.` when the package reaches the retry limit.
- Set the package and specification version to 13.0.0 and use `@eliware/test` v13.
- Group request, response, and transport code under `src/webhook/` with matching tests.
- Use the canonical npm workflow. Validate version tags before publication and publish with provenance.
- Use checkout v7 and full Git history in validation workflows.
- Use `git pull` in the Knit deployment workflow.
- Use the complete Discord webhook route in `.env.example`.
- Align repository guidance, the README, user guides, and example with the current package behavior.

## 12.0.0 — 2026-10-12

### Added

- Add repository metadata with ID `E-201`.
- Add end user guides for setup, API options, payload limits, and common errors.
- Add examples, specifications, and shared CI and publish workflows.
- Split request transport, response handling, and retry coordination into focused modules.

### Changed

- Move runtime code and type declarations into `src/`.
- Use canonical package metadata, scripts, and Prettier settings.
- Use the shared `@eliware/test` v12 harness.
- Keep the existing API, retry rules, cancellation, and payload checks.
- Rewrite repository guidance and user docs in direct English.
- Set the knit checkout path to `/eliware/discord-webhook`.
- Include docs, examples, specifications, and repository guidance in the package.
- Set the license copyright year to 2026.

### Fixed

- Reject webhook URLs that do not use HTTP or HTTPS.
- Remove abort listeners after retry waits.
- Reject arrays where Discord expects embed fields.
- Stop response body reads when the caller aborts.

## 2.0.0 — 2026-08-25

### Changed

- Use the shared `@eliware/test` harness for tests and lint checks.
- Require Node.js 26 and keep the package ESM-only.
- Run CI on Ubuntu and Windows. Publish only from version tags.
