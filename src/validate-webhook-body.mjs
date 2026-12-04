import DISCORD_LIMITS from "./limits.mjs";
import validateEmbeds from "./payload/embeds-validation.mjs";

/** Validate payloads against Discord limits before making a network request. */
function validateWebhookBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Discord webhook body must be an object.");
  }
  if (body.content !== undefined && typeof body.content !== "string") {
    throw new Error("Discord webhook content must be a string.");
  }
  if (body.content !== undefined && body.content.length > DISCORD_LIMITS.content) {
    throw new Error(`Discord webhook content exceeds ${DISCORD_LIMITS.content} characters.`);
  }
  const embeds = validateEmbeds(body.embeds);
  const hasContent = body.content !== undefined && body.content.length > 0;
  const hasEmbeds = embeds.length > 0;
  const hasComponents = Array.isArray(body.components) && body.components.length > 0;
  const hasPoll = body.poll !== undefined && body.poll !== null;
  if (!hasContent && !hasEmbeds && !hasComponents && !hasPoll) {
    throw new Error("Discord webhook body must include content, embeds, components, or poll.");
  }
  return true;
}

export default validateWebhookBody;
