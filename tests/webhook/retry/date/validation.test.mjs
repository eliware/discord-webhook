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
  { year: 275760, day: 14, month: "Sep" },
  { weekday: "Sat", day: 31, month: "Apr", year: 2022 },
  { weekday: "Tue" },
])("rejects invalid date part: %o", (parts) => {
  expect(validateRetryDate({ ...validParts, ...parts })).toBeNull();
});

test("validates years below 100 without changing their century", () => {
  const date = new Date(0);
  date.setUTCFullYear(99, 9, 21);
  date.setUTCHours(7, 28, 0, 0);
  jest.spyOn(Date, "now").mockReturnValue(date.getTime() - 60_000);
  expect(validateRetryDate({ ...validParts, year: 99 })).toBe(60_000);
});
