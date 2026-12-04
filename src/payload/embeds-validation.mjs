import DISCORD_LIMITS from "../limits.mjs";
import validateEmbed from "./embed/validation.mjs";
import getEmbedTextLength from "./embed/text.mjs";

function validateEmbeds(embeds) {
  if (embeds !== undefined && !Array.isArray(embeds)) {
    throw new Error("Discord webhook embeds must be an array.");
  }
  const collection = embeds ?? [];
  if (collection.length > DISCORD_LIMITS.embeds) {
    throw new Error(`Discord webhook supports at most ${DISCORD_LIMITS.embeds} embeds.`);
  }
  let total = 0;
  for (const [index, embed] of collection.entries()) {
    validateEmbed(embed, index);
    total += getEmbedTextLength(embed);
  }
  if (total > DISCORD_LIMITS.totalEmbedText) {
    throw new Error(
      `Discord webhook embed text exceeds ${DISCORD_LIMITS.totalEmbedText} characters.`,
    );
  }
  return collection;
}

export default validateEmbeds;
