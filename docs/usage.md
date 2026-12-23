# Usage

## Requirements

Use Node.js 26 or later. The package uses ECMAScript modules and the built-in `fetch` API.
The package includes TypeScript declarations.

## Install and configure

Run this command in your project:

```sh
npm install @eliware/discord-webhook
```

Set `DISCORD_WEBHOOK` in the shell or runtime that starts your Node.js application.
The package reads this variable when `sendMessage` does not receive a `url` option.
The package does not read `.env` files. Use your runtime or a separate environment-file package to load them.

On Enterprise Linux, set the variable in the shell before you start the application:

```sh
export DISCORD_WEBHOOK='https://discord.com/api/webhooks/your-webhook-id/your-webhook-token'
```

Replace the placeholder values with the URL that Discord generated for your webhook.
Keep the URL private because it grants access to the webhook.

## Send a message

Import `sendMessage` and pass a Discord message object as `body`:

```js
import { sendMessage } from "@eliware/discord-webhook";

const response = await sendMessage({
  body: {
    content: "Deployment completed.",
    embeds: [{ title: "Build", description: "All checks passed." }],
    allowed_mentions: { parse: [] },
  },
  wait: true,
});

const message = await response.json();
console.log(message.id);
```

When `wait` is `true`, Discord places the created message in the response body.
Discord returns an empty `204` response when `wait` is `false`.
The default value is `false`. The function returns the native `Response` object for each `2xx` response.
Call `response.json()` to read the created message when `wait` is `true`.

The function reports failure when local validation fails, a request fails, or Discord returns an HTTP error.
Local validation and HTTP errors use `Error` objects. A custom `fetchFn` can fail with any value, and the package passes that value through unchanged.
Check each caught value before you read its properties.

The package sends a `POST` request with a JSON body. It does not create a Discord client or keep a connection open.
Read the response body only when `wait` is `true`. Discord returns an empty response by default.

## Public API

The package exports three JavaScript functions and values:

| Export                      | Description                                                        |
| --------------------------- | ------------------------------------------------------------------ |
| `sendMessage(params)`       | Validate and send one webhook message.                             |
| `validateWebhookBody(body)` | Check the supported local message rules without sending a request. |
| `DISCORD_LIMITS`            | Read the frozen object with the message and embed limits.          |

The package also includes TypeScript declarations for `DiscordEmbed`, `DiscordMessage`, `SendMessageParams`, and `WebhookLogger`.

Use the declarations from the package import:

```ts
import { sendMessage, type SendMessageParams } from "@eliware/discord-webhook";

const options: SendMessageParams = {
  body: { content: "Build complete." },
  wait: true,
};

const response = await sendMessage(options);
```

## Options

Pass one object to `sendMessage`.

| Option       | Default            | Description                                                                           |
| ------------ | ------------------ | ------------------------------------------------------------------------------------- |
| `body`       | Required           | Discord message data.                                                                 |
| `url`        | `DISCORD_WEBHOOK`  | HTTPS URL on `discord.com` with the webhook API path and an optional version segment. |
| `maxRetries` | `3`                | Number of retries for HTTP 429 responses. Use an integer from 0 to 10.                |
| `fetchFn`    | `globalThis.fetch` | Fetch-compatible function for the request.                                            |
| `timeoutMs`  | `30000`            | Time limit in milliseconds for each request. Use a positive number.                   |
| `signal`     | None               | `AbortSignal` that can cancel a request or retry wait.                                |
| `wait`       | `false`            | Ask Discord to return the created message.                                            |
| `threadId`   | None               | Send the message to a `thread` by its ID.                                             |
| `threadName` | None               | Create a `thread` with this name in a forum or media channel.                         |
| `logger`     | None               | Optional logger with methods for the supported log levels.                            |

Use the URL that Discord generated for the webhook. The package accepts only HTTPS URLs on `discord.com` with the webhook API path.
The path may include an API version segment, such as `/api/vN/webhooks/{id}/{token}`.
The package ignores `wait` and `thread_id` values in the URL. Set the `wait` and `threadId` options to control these values.

## Logging

Pass a logger with `logger` to receive structured event names and safe context. The package does not log when you omit this option.
Logger methods use the `method(message, context)` interface. Each method is optional.
The supported levels are `error`, `warn`, `info`, `http`, `verbose`, `debug`, and `silly`.
The package skips a level when the logger does not provide its method.

Install a logger package as a direct dependency of your project. A direct dependency is a package that your project lists in its own `package.json`.
The `@eliware/discord-webhook` dependency on `@eliware/common` does not make `@eliware/common` a direct dependency of your project.

### Application projects

Use `@eliware/common` to create a logger in an application. Install both packages:

```sh
npm install @eliware/discord-webhook @eliware/common
```

Import `createLogger` from `@eliware/common/log`:

```js
import { createLogger } from "@eliware/common/log";
import { sendMessage } from "@eliware/discord-webhook";

const logger = createLogger({ format: "json", level: "http" });
await sendMessage({ body: { content: "Deployment completed." }, logger });
```

### Library projects

Use `@eliware/common` to create a logger in a library. Install both packages:

```sh
npm install @eliware/discord-webhook @eliware/common
```

Import `createLogger` from `@eliware/common/log`:

```js
import { createLogger } from "@eliware/common/log";
import { sendMessage } from "@eliware/discord-webhook";

const logger = createLogger({ format: "json", level: "http" });
await sendMessage({ body: { content: "Deployment completed." }, logger });
```

The logger receives the event name as `message` and an object with event details as `context`.
The package emits these events:

| Level     | Event                          | Context fields            |
| --------- | ------------------------------ | ------------------------- |
| `silly`   | `webhook.message.received`     | `operation`               |
| `debug`   | `webhook.message.validated`    | `operation`               |
| `verbose` | `webhook.request.attempt`      | `attempt`                 |
| `http`    | `webhook.request.sent`         | `timeoutMs`               |
| `http`    | `webhook.response.received`    | `attempt`, `status`       |
| `info`    | `webhook.request.succeeded`    | `attempt`, `status`       |
| `warn`    | `webhook.rate_limit.received`  | `attempt`, `retryAfterMs` |
| `debug`   | `webhook.retry.scheduled`      | `attempt`, `retryAfterMs` |
| `error`   | `webhook.request.failed`       | `errorType`               |
| `error`   | `webhook.retry_limit.exceeded` | `attempts`                |

The package does not include the webhook URL, message body, credentials, or raw error text in its records.
Your logger controls level filtering and output. Make sure that its methods do not throw errors.

The `wait` and `threadId` options become URL query values. The `threadName` option becomes the `thread_name` JSON field.
Discord requires `thread_id` or `thread_name` when a webhook posts in a forum or media channel.
Discord creates a `thread` when the request uses `threadName`.
Discord sends a message to an existing `thread` when the request uses `threadId`.

The package requires HTTPS because the URL contains a secret token.
The package sends JSON. It does not upload files. Do not use `files` to upload binary data.
Discord validates the message fields that this package does not check.

## Payload checks

Call `validateWebhookBody(body)` to run the same local checks that `sendMessage` runs before each request.
The function returns `true` when the checks pass. It throws an `Error` when a checked limit or object shape fails.

| Message field                |          Maximum |
| ---------------------------- | ---------------: |
| Message content              | 2,000 characters |
| Embeds for each message      |               10 |
| Embed title                  |   256 characters |
| Embed description            | 4,096 characters |
| Embed footer text            | 2,048 characters |
| Embed author name            |   256 characters |
| Fields for each embed        |               25 |
| Field name                   |   256 characters |
| Field value                  | 1,024 characters |
| Combined text for all embeds | 6,000 characters |

The local check counts Unicode code points for message content and embed text.
It excludes leading and trailing whitespace from embed text counts. The package sends the full text to Discord.

The local check requires a string for `content` when you include it.
It requires an array for `embeds` and an array for `fields` when you include them.
It requires each embed, footer, author, and field to be an object.
It checks the listed text limits and string types for embed text values.
It does not validate every Discord field or the content of `components` and `poll`.
The body must include non-empty `content`, a non-empty `embeds` array, a non-empty `components` array, or a non-null `poll` value.

`DISCORD_LIMITS` exports a frozen object with the supported limit values.

## Retries, timeouts, and errors

The package retries HTTP 429 rate-limit responses a maximum of `maxRetries` times.
The first request does not count as a retry. The package does not retry other HTTP errors.
The package reads the `Retry-After` response header as seconds or an HTTP date.
An HTTP date gives a date and time in the standard HTTP format.

For RFC 850 dates, the package interprets dates more than 50 years in the future as dates in the previous century.
If that value is missing or invalid, the package reads `retry_after` from the response body.

The package waits for the full interval that Discord provides.
The request timeout does not limit the retry wait.
If both retry values are missing or invalid, the package waits one second.
After the final rate-limit response, the package throws `Rate limit retry count exceeded.`

The timeout applies to each fetch request. For an HTTP error or rate limit, it also covers the response body read.
For a 2xx response, the package returns the `Response` without reading its body.
The timeout does not cover later reads from a 2xx response body or time spent waiting between retries.

The package throws `Webhook request timed out.` when the timeout ends the request.
The package throws `Webhook request aborted.` when the caller cancels before or during a request.
The package includes the HTTP status and response text in errors for other HTTP errors, when available.
Network errors from `fetch` can also reject the request. The package does not convert them to a package-specific error.

## Use a custom fetch function

Set `fetchFn` to a function that accepts the same URL and options as the built-in `fetch` function.
The package passes a `POST` method, a JSON content type, a serialized body, and an `AbortSignal` to this function.
Return a response object with `status` and `text()` behavior for HTTP errors or rate limits.
The package uses `ok` when the response provides it. The package reads `headers.get("retry-after")` when that method is available.
Respect the supplied signal so that the timeout and caller cancellation can stop the network request.

## Cancel a request

Create an `AbortController` and pass its signal to `sendMessage`:

```js
const controller = new AbortController();
const pending = sendMessage({
  body: { content: "Build complete." },
  signal: controller.signal,
});

controller.abort();
try {
  await pending;
} catch (error) {
  console.log(error.message);
}
```

The promise rejects with `Webhook request aborted.` when the signal cancels a request or retry wait.

## Security

Keep the webhook URL secret because it contains a private token.
Store the URL in an environment variable or secret store. Do not put it in source files, commits, logs, or support messages.
