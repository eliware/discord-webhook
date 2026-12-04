import { expect, test } from "@jest/globals";
import validateMessagePresence from "../../src/payload/message-presence.mjs";

test("rejects bodies without a supported message field", () => {
  for (const body of [
    {},
    { content: "" },
    { content: " \t\n " },
    { content: { length: 5 } },
    { unknown: "value" },
  ]) {
    expect(() => validateMessagePresence(body, [])).toThrow(
      "Discord webhook body must include content, embeds, components, or poll.",
    );
  }
});

test("accepts supported message fields", () => {
  for (const [body, embeds] of [
    [{ content: "message" }, []],
    [{}, [{}]],
    [{ components: [{}] }, []],
    [{ poll: {} }, []],
  ]) {
    expect(() => validateMessagePresence(body, embeds)).not.toThrow();
  }
});
