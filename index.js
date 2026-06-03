const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ]
});

const PREFIX = '!';

client.once('ready', () => {
  console.log(`✅ Bot connecté en tant que ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/\s+/);
  const command = args.shift()?.toLowerCase();

  if (command === 'clear') {
    if (!message.member?.permissions.has(PermissionsBitField.Flags.ManageMessages)) {
      return message.reply('❌ Tu dois avoir la permission "Gérer les messages".');
    }

    const nombre = parseInt(args[0], 10);
    if (isNaN(nombre) || nombre < 1 || nombre > 100) {
      return message.reply('📝 Utilisation : `!clear <nombre>` (1-100)');
    }

    try {
      const messages = await message.channel.messages.fetch({ limit: nombre });
      const deleted = await message.channel.bulkDelete(messages, true);

      const confirm = await message.channel.send(
        `✅ ${deleted.size} message${deleted.size > 1 ? 's' : ''} supprimé${deleted.size > 1 ? 's' : ''}.`
      );

      setTimeout(() => confirm.delete().catch(() => {}), 3000);
    } catch (err) {
      if (err.code === 50034) {
        message.reply('⚠️ Impossible de supprimer des messages de plus de 14 jours.');
      } else {
        console.error(err);
        message.reply('❌ Une erreur est survenue.');
      }
    }
  }
});

const TOKEN = process.env.DISCORD_TOKEN;
if (!TOKEN) {
  console.error('❌ Variable DISCORD_TOKEN manquante.');
  process.exit(1);
}

client.login(TOKEN);
