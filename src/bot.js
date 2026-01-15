import { Client, GatewayIntentBits, Collection } from "discord.js";

export const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.DirectMessages
  ]
});

client.commands = new Collection();
