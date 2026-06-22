import "dotenv/config";
import {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
  EmbedBuilder,
} from "discord.js";

const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error("ERROR: DISCORD_TOKEN is not set in your .env file.");
  process.exit(1);
}

const OWNER_ID = "1328851260824223769";

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

const vouchCommand = new SlashCommandBuilder()
  .setName("vouch")
  .setDescription("Vouch for Ash 💗")
  .addStringOption((opt) =>
    opt.setName("message").setDescription("Your vouch message").setRequired(true)
  )
  .addIntegerOption((opt) =>
    opt
      .setName("stars")
      .setDescription("Your rating (1–5 stars)")
      .setRequired(false)
      .addChoices(
        { name: "⭐ 1 star", value: 1 },
        { name: "⭐⭐ 2 stars", value: 2 },
        { name: "⭐⭐⭐ 3 stars", value: 3 },
        { name: "⭐⭐⭐⭐ 4 stars", value: 4 },
        { name: "⭐⭐⭐⭐⭐ 5 stars", value: 5 }
      )
  );

const restoreCommand = new SlashCommandBuilder()
  .setName("restore_vouches")
  .setDescription("Restore all Ash vouches 💗");

async function registerCommands(clientId) {
  const rest = new REST({ version: "10" }).setToken(token);
  const commands = [vouchCommand.toJSON(), restoreCommand.toJSON()];
  await rest.put(Routes.applicationCommands(clientId), { body: commands });
  console.log("✅ Slash commands registered.");
}

client.once("ready", async (c) => {
  console.log(`✅ Ash Vouches bot online as ${c.user.tag}`);
  try {
    await registerCommands(c.user.id);
  } catch (err) {
    console.error("Failed to register slash commands:", err);
  }
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "vouch") {
    const vouchMessage = interaction.options.getString("message", true);
    const stars = interaction.options.getInteger("stars") ?? 5;
    const user = interaction.user;
    const now =
      new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
    const starDisplay = "⭐".repeat(stars);

    const embed = new EmbedBuilder()
      .setColor(0xff69b4)
      .setTitle("Ash 💗")
      .setDescription(`💗 Thanks for vouching for Ash!\n\n${starDisplay}`)
      .addFields(
        { name: "💬 Vouch:", value: vouchMessage },
        { name: "👤 Vouched by:", value: `<@${user.id}>` },
        { name: "🕐 Vouched at:", value: now }
      )
      .setFooter({ text: "Ash Vouch Bot 💗" })
      .setThumbnail(user.displayAvatarURL({ size: 256 }));

    await interaction.reply({ embeds: [embed] });

    try {
      const reply = await interaction.fetchReply();
      await reply.react("💗");
    } catch (err) {
      console.warn("Failed to react:", err);
    }
  } else if (interaction.commandName === "restore_vouches") {
    await interaction.reply({
      content: "Restoring all Ash vouches 💗...",
      ephemeral: true,
    });
  }
});

client.login(token).catch((err) => {
  console.error("Failed to log in to Discord:", err);
  process.exit(1);
});
