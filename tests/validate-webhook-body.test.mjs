import { expect, test } from "@jest/globals";
import validateWebhookBody from "../src/validate-webhook-body.mjs";

test("accepts valid webhook payloads", () => {
  expect(
    validateWebhookBody({
      content: "hello",
      embeds: [
        {
          title: "title",
          author: { name: "author" },
          footer: { text: "footer" },
          fields: [{ name: "name", value: "value" }],
        },
      ],
    }),
  ).toBe(true);
});

test("rejects missing or invalid top-level bodies", () => {
  for (const body of [undefined, null, "text", []]) {
    expect(() => validateWebhookBody(body)).toThrow("Discord webhook body must be an object.");
  }
});

test("requires a supported message field", () => {
  for (const body of [{}, { content: "" }, { embeds: [] }, { unknown: "value" }]) {
    expect(() => validateWebhookBody(body)).toThrow(
      "Discord webhook body must include content, embeds, components, or poll.",
    );
  }
  for (const body of [
    { content: "message" },
    { embeds: [{}] },
    { components: [{}] },
    { poll: {} },
  ]) {
    expect(validateWebhookBody(body)).toBe(true);
  }
});

test("rejects content that exceeds Discord limits", () => {
  expect(() => validateWebhookBody({ content: "x".repeat(2001) })).toThrow(/content exceeds 2000/);
});

test("rejects content that is not a string", () => {
  for (const content of [42, null, {}]) {
    expect(() => validateWebhookBody({ content })).toThrow(
      "Discord webhook content must be a string.",
    );
  }
});
