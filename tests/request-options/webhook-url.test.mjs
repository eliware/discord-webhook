import { expect, test } from "@jest/globals";
import validateWebhookUrl from "../../src/request-options/webhook-url.mjs";

test("accepts valid HTTPS webhook URLs", () => {
  for (const url of [
    "https://discord.com/api/webhooks/id:opaque/token+opaque~value",
    "https://discord.com/api/webhooks/123/token?other=value",
    "https://discord.com/api/webhooks/123/token#fragment",
    "https://updater.example/hooks/custom-path",
    "https://hooks.example/any/valid/path?key=value",
  ]) {
    expect(validateWebhookUrl(url)).toBeUndefined();
  }
});

test("rejects unsupported webhook URLs", () => {
  for (const url of [
    undefined,
    123,
    "bad",
    "http://example.com",
    "file:///tmp/webhook",
    "ftp://example.com",
    "https://user@discord.com/api/webhooks/123456789012345678/token",
    "https://user:password@example.com/hook",
  ]) {
    expect(() => validateWebhookUrl(url)).toThrow("valid webhook URL");
  }
});
