/**
 * Ready Event
 * Fires when bot is ready
 */

const chalk = require('chalk');

module.exports = {
  name: 'ready',
  once: true,

  execute(client, bot) {
    console.log(chalk.green(`✓ Bot logged in as ${client.user.tag}`));
    
    // Set bot status
    client.user.setPresence({
      activities: [{ name: 'Dark Angel Panel | !help' }],
      status: 'online',
    });

    console.log(chalk.cyan(`✓ Bot status set`));
  },
};
