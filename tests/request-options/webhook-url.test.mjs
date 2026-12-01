import { expect, test } from "@jest/globals";
import validateWebhookUrl from "../../src/request-options/webhook-url.mjs";

test("accepts supported webhook URLs", () => {
  for (const url of [
    "https://discord.com/api/webhooks/id:opaque/token+opaque~value",
    "https://discord.com/api/webhooks/123/token?other=value",
    "https://discord.com/api/webhooks/123/token#fragment",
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
    "https://example.com/api/webhooks/123456789012345678/token",
    "https://discord.com/messages/123456789012345678/token",
    "https://discord.com.evil.com/api/webhooks/123456789012345678/token",
    "https://discord.com:8443/api/webhooks/123456789012345678/token",
    "https://user@discord.com/api/webhooks/123456789012345678/token",
    "https://discord.com/api/webhooks/123%2F456/token",
    "https://discord.com/api/webhooks/123/token%5Cextra",
  ]) {
    expect(() => validateWebhookUrl(url)).toThrow("valid webhook URL");
  }
});
