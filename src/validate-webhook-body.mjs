import DISCORD_LIMITS from "./limits.mjs";
import validateEmbeds from "./payload/embeds-validation.mjs";
import validateMessagePresence from "./payload/message-presence.mjs";

/** Validate payloads against Discord limits before making a network request. */
function validateWebhookBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Discord webhook body must be an object.");
  }
  if (body.content !== undefined && typeof body.content !== "string") {
    throw new Error("Discord webhook content must be a string.");
  }
  if (body.content !== undefined && Array.from(body.content).length > DISCORD_LIMITS.content) {
    throw new Error(`Discord webhook content exceeds ${DISCORD_LIMITS.content} characters.`);
  }
  const embeds = validateEmbeds(body.embeds);
  validateMessagePresence(body, embeds);
  return true;
}

export default validateWebhookBody;
