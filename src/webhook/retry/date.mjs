import parseImfFixdate from "./date/imf-fixdate.mjs";
import parseRfc850 from "./date/rfc850.mjs";
import parseAsctime from "./date/asctime.mjs";
import validateRetryDate from "./date/validation.mjs";

function parseRetryDate(value) {
  if (typeof value !== "string") return null;
  const currentYear = new Date(Date.now()).getUTCFullYear();
  const parts = parseImfFixdate(value) ?? parseRfc850(value, currentYear) ?? parseAsctime(value);
  if (!parts) return null;
  return validateRetryDate(parts);
}

export default parseRetryDate;
