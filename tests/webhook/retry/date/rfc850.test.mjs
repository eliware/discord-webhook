import { expect, test } from "@jest/globals";
import parseRfc850 from "../../../../src/webhook/retry/date/rfc850.mjs";

test("maps two-digit years to the nearest valid century", () => {
  expect(parseRfc850("Friday, 21-Oct-77 07:28:00 GMT", new Date("2026-12-22T12:00:00Z"))).toEqual({
    weekday: "Friday",
    day: 21,
    month: "Oct",
    year: 1977,
    time: "07:28:00",
  });
});

test("rejects values outside the RFC 850 format", () => {
  expect(parseRfc850("Wed Oct 21 07:28:00 2015", new Date("2026-12-22T12:00:00Z"))).toBeNull();
});

test("maps dates beyond the 50 year boundary to the past", () => {
  const now = new Date("2026-12-22T12:00:00Z");
  expect(parseRfc850("Monday, 22-Dec-76 12:00:00 GMT", now).year).toBe(2076);
  expect(parseRfc850("Monday, 22-Dec-76 12:00:01 GMT", now).year).toBe(1976);
});
