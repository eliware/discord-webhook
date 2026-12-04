import { expect, test } from "@jest/globals";
import validateEmbeds from "../../src/payload/embeds-validation.mjs";

test("accepts an absent embed collection", () => {
  expect(validateEmbeds()).toEqual([]);
});

test("rejects embed collections that are not arrays", () => {
  for (const embeds of [{}, "invalid", null]) {
    expect(() => validateEmbeds(embeds)).toThrow("Discord webhook embeds must be an array.");
  }
});

test("rejects too many embeds", () => {
  expect(() => validateEmbeds(Array.from({ length: 11 }, () => ({})))).toThrow(/at most 10 embeds/);
});

test("rejects total embed text over the limit within one embed", () => {
  expect(() =>
    validateEmbeds([
      {
        title: "x".repeat(256),
        description: "x".repeat(4096),
        footer: { text: "x".repeat(2048) },
      },
    ]),
  ).toThrow(/embed text exceeds 6000/);
});

test("enforces the total embed text limit across all embeds", () => {
  expect(() =>
    validateEmbeds([{ description: "x".repeat(4000) }, { description: "y".repeat(2001) }]),
  ).toThrow(/embed text exceeds 6000/);
});
