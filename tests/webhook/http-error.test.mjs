import { expect, test } from "@jest/globals";
import throwHttpError from "../../src/webhook/http-error.mjs";

test("preserves abort errors while reading an HTTP error body", async () => {
  const controller = new AbortController();
  controller.abort();
  const response = { status: 400, text: async () => "bad payload" };
  await expect(throwHttpError(response, controller.signal)).rejects.toMatchObject({
    name: "AbortError",
    message: "Request aborted.",
  });
});
