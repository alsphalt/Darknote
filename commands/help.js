/**
 * Help Command
 * Display available commands
 */

module.exports = {
  name: 'help',
  description: 'Show available commands',
  aliases: ['commands', 'h'],

  async execute(user, args, bot) {
    const commands = bot.commands.map((cmd) => ({
      name: cmd.name,
      description: cmd.description || 'No description',
      aliases: cmd.aliases ? cmd.aliases.join(', ') : 'None',
    }));

    const embed = {
      title: '📖 Dark Angel Bot Commands',
      description: 'Available commands:',
      fields: commands.map((cmd) => ({
        name: `\`${cmd.name}\``,
        value: `${cmd.description}\n*Aliases: ${cmd.aliases}*`,
        inline: false,
      })),
      color: 0x7289da,
      timestamp: new Date(),
      footer: {
        text: 'Dark Angel Bot - by deadnote',
      },
    };

    await user.send({ embeds: [embed] });
  },
};
