function validateMessagePresence(body, embeds) {
  const hasContent = typeof body.content === "string" && body.content.trim().length > 0;
  const hasEmbeds = embeds.length > 0;
  const hasComponents = Array.isArray(body.components) && body.components.length > 0;
  const hasPoll = body.poll !== undefined && body.poll !== null;
  if (!hasContent && !hasEmbeds && !hasComponents && !hasPoll) {
    throw new Error("Discord webhook body must include content, embeds, components, or poll.");
  }
}

export default validateMessagePresence;
