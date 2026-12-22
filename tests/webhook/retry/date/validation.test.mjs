import { afterEach, expect, jest, test } from "@jest/globals";
import validateRetryDate from "../../../../src/webhook/retry/date/validation.mjs";

afterEach(() => jest.restoreAllMocks());

const validParts = {
  weekday: "Wed",
  day: 21,
  month: "Oct",
  year: 2015,
  time: "07:28:00",
};

test("validates date parts and returns the remaining delay", () => {
  jest.spyOn(Date, "now").mockReturnValue(Date.parse("Wed, 21 Oct 2015 07:27:00 GMT"));
  expect(validateRetryDate(validParts)).toBe(60_000);
});

test.each([
  { time: "24:28:00" },
  { time: "07:60:00" },
  { time: "07:28:60" },
  { month: "Foo" },
  { day: 31, month: "Feb" },
  { weekday: "Sat", day: 31, month: "Apr", year: 2022 },
  { year: 99 },
  { weekday: "Tue" },
])("rejects invalid date part: %o", (parts) => {
  expect(validateRetryDate({ ...validParts, ...parts })).toBeNull();
});
