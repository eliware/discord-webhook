function validateWebhookUrl(url) {
  if (!url || typeof url !== "string") throw new Error("A valid webhook URL is required.");
  try {
    const target = new URL(url);
    if (target.protocol !== "https:" || !target.hostname || target.username || target.password)
      throw new Error("Unsupported webhook URL scheme.");
  } catch {
    throw new Error("A valid webhook URL is required.");
  }
}

export default validateWebhookUrl;
