/**
 * Status Command
 * Get panel/server status
 */

const axios = require('axios');
const chalk = require('chalk');

module.exports = {
  name: 'status',
  description: 'Get server/panel status',
  aliases: ['info', 'serverinfo'],

  async execute(user, args, bot) {
    try {
      const response = await axios.get(`${bot.config.panelUrl}/api/system`, {
        headers: {
          Authorization: `Bearer ${bot.config.panelKey}`,
        },
      });

      const data = response.data;

      const embed = {
        title: '📊 Server Status',
        fields: [
          {
            name: 'CPU Usage',
            value: `\`${data.cpu || 'N/A'}%\``,
            inline: true,
          },
          {
            name: 'Memory Usage',
            value: `\`${data.memory || 'N/A'}%\``,
            inline: true,
          },
          {
            name: 'Disk Usage',
            value: `\`${data.disk || 'N/A'}%\``,
            inline: true,
          },
          {
            name: 'Uptime',
            value: `\`${data.uptime || 'N/A'}\``,
            inline: true,
          },
        ],
        color: 0x00ff00,
        timestamp: new Date(),
      };

      await user.send({ embeds: [embed] });
      console.log(chalk.green('✓ Status command executed'));
    } catch (error) {
      console.error(chalk.red('Status command error:'), error.message);
      await user.send({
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
