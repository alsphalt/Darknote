/**
 * Message Create Event
 * Fires when a message is sent
 */

const chalk = require('chalk');

module.exports = {
  name: 'messageCreate',

  async execute(message, bot) {
    // Ignore bot messages
    if (message.author.bot) return;

    // Only respond to DMs
    if (!message.isDMChannel()) return;

    const args = message.content.slice(bot.config.prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = bot.commands.get(commandName);

    if (!command) {
      return message.reply({
        embeds: [
          {
            title: '❌ Command Not Found',
            description: `Command \`${commandName}\` does not exist. Use \`${bot.config.prefix}help\` to see available commands.`,
            color: 0xff0000,
          },
        ],
      });
    }

    try {
      await command.execute(message.author, args, bot);
      console.log(chalk.green(`✓ Command executed: ${commandName} by ${message.author.tag}`));
    } catch (error) {
      console.error(chalk.red(`✗ Error executing command ${commandName}:`), error);
      await message.reply({
        embeds: [
          {
            title: '❌ Error',
            description: error.message,
            color: 0xff0000,
          },
        ],
      });
    }
  },
};
