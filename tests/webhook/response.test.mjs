import { expect, test } from "@jest/globals";
import readResponse from "../../src/webhook/response.mjs";

test("returns a successful response without retry", async () => {
  const response = { status: 204, ok: true };
  await expect(readResponse(response)).resolves.toEqual({ response, retryAfter: null });
});

test("accepts a successful response when ok is absent", async () => {
  const response = { status: 204 };
  await expect(readResponse(response)).resolves.toEqual({ response, retryAfter: null });
});

test("classifies an unsuccessful response when ok is absent", async () => {
  const response = { status: 199, text: async () => "" };
  await expect(readResponse(response)).rejects.toThrow("Discord webhook request failed (199)");
});

test("returns retry delay from the rate limit header", async () => {
  const response = { status: 429, headers: { get: () => "2" } };
  await expect(readResponse(response)).resolves.toEqual({ response, retryAfter: 2000 });
});

test("continues rate limit handling when the response body cannot be read", async () => {
  const response = {
    status: 429,
    headers: { get: () => "2" },
    text: async () => {
      throw new Error("body read failed");
    },
  };
  await expect(readResponse(response)).resolves.toEqual({ response, retryAfter: 2000 });
});

test("preserves abort errors while reading a rate limit response body", async () => {
  const controller = new AbortController();
  controller.abort();
  const response = { status: 429, headers: { get: () => "2" }, text: async () => "" };
  await expect(readResponse(response, controller.signal)).rejects.toMatchObject({
    name: "AbortError",
    message: "Request aborted.",
  });
});

test("includes an HTTP error response body in the error", async () => {
  const response = { status: 400, ok: false, text: async () => "bad payload" };
  await expect(readResponse(response)).rejects.toThrow(
    "Discord webhook request failed (400): bad payload",
  );
});

test("reports an HTTP error without a response body", async () => {
  const response = { status: 500, ok: false, text: async () => "" };
  await expect(readResponse(response)).rejects.toThrow("Discord webhook request failed (500)");
});

test("reports an HTTP error when reading the response body fails", async () => {
  const response = {
    status: 400,
    ok: false,
    text: async () => {
      throw new Error("body read failed");
    },
  };
  await expect(readResponse(response)).rejects.toThrow("Discord webhook request failed (400)");
});
