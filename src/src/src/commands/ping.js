import { SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("ping")
  .setDescription("Test command");

export async function execute(interaction) {
  await interaction.reply("Pong! Bot is working.");
}
