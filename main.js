#!/usr/bin/env node

/**
 * Dark Angel Bot - Main Entry Point
 * Author: deadnote
 * Panel Bot for hosting management
 */

const chalk = require('chalk');
const figlet = require('figlet');
require('dotenv').config();

// Import bot client
const { BotClient } = require('./index.js');

// Create bot instance
const bot = new BotClient();

// Display startup banner
console.clear();
console.log(
  chalk.cyan(
    figlet.textSync('Dark Angel', {
      horizontalLayout: 'default',
      verticalLayout: 'default',
    })
  )
);

console.log(chalk.green('╔════════════════════════════════════════╗'));
console.log(chalk.green('║     Dark Angel Bot - Panel Control     ║'));
console.log(chalk.green('║          Author: deadnote             ║'));
console.log(chalk.green('╚════════════════════════════════════════╝'));
console.log('');

// Initialize bot
bot.initialize()
  .then(() => {
    console.log(chalk.green('✓ Bot initialized successfully'));
    console.log(chalk.blue(`✓ Bot started at ${new Date().toLocaleString()}`));
  })
  .catch((error) => {
    console.error(chalk.red('✗ Failed to initialize bot:'), error.message);
    process.exit(1);
  });

// Handle process errors
process.on('unhandledRejection', (reason, promise) => {
  console.error(chalk.red('Unhandled Rejection at:'), promise, chalk.red('reason:'), reason);
});

process.on('uncaughtException', (error) => {
  console.error(chalk.red('Uncaught Exception:'), error);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log(chalk.yellow('\n✓ Shutting down gracefully...'));
  process.exit(0);
});
