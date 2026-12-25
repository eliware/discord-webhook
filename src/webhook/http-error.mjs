import readBody from "./body-reader.mjs";

async function throwHttpError(response, signal) {
  try {
    await readBody(response, signal);
  } catch (error) {
    if (error?.name === "AbortError") throw error;
  }
  throw new Error(`Webhook request failed (${response.status}).`);
}

export default throwHttpError;
