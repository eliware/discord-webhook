import validateWebhookUrl from "./request-options/webhook-url.mjs";

const MAX_RETRIES = 10;

function validateOptions({ body, url, maxRetries, fetchFn, timeoutMs, signal }) {
  validateWebhookUrl(url);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("A valid body object is required.");
  }
  if (typeof fetchFn !== "function") throw new Error("fetchFn must be a function.");
  if (!Number.isInteger(maxRetries) || maxRetries < 0 || maxRetries > MAX_RETRIES) {
    throw new Error(`maxRetries must be an integer from 0 to ${MAX_RETRIES}.`);
  }
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    throw new Error("timeoutMs must be a positive number.");
  }
  if (signal?.aborted) throw new Error("Webhook request aborted.");
}

export default validateOptions;
