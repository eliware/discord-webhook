import { sendMessage } from "@eliware/discord-webhook";

sendMessage({ body: { content: "message" } });

// @ts-expect-error Pass the required request parameters.
sendMessage();

// @ts-expect-error The body property is required.
sendMessage({ url: "https://discord.com" });
