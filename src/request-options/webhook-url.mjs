const WEBHOOK_PATH = /^\/api(?:\/v\d+)?\/webhooks\/[^/]+\/[^/]+\/?$/;

function validateWebhookUrl(url) {
  if (!url || typeof url !== "string") throw new Error("A valid webhook URL is required.");
  try {
    const target = new URL(url);
    if (
      target.protocol !== "https:" ||
      target.hostname !== "discord.com" ||
      target.port !== "" ||
      target.username !== "" ||
      target.password !== "" ||
      /%2f|%5c/i.test(target.pathname) ||
      !WEBHOOK_PATH.test(target.pathname)
    ) {
      throw new Error("Unsupported webhook URL scheme.");
    }
  } catch {
    throw new Error("A valid webhook URL is required.");
  }
}

export default validateWebhookUrl;
