// Example usage for @eliware/discord-webhook.
import { sendMessage } from "@eliware/discord-webhook";

const body = { content: "Hello from discord-webhook!" };

try {
  const response = await sendMessage({ body });
  if (response.ok) {
    console.log("Message sent successfully!");
  } else {
    console.error("Failed to send message:", response.status, await response.text());
  }
} catch (err) {
  console.error("Error sending message:", err);
}
