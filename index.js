/**
 * Dark Angel Bot - Core Client
 * Main bot client that manages commands, events, and panel integration
 */

const discord = require('discord.js');
const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');
const express = require('express');
const bodyParser = require('body-parser');

class BotClient {
  constructor() {
    this.client = new discord.Client({
      intents: [
        discord.GatewayIntentBits.Guilds,
        discord.GatewayIntentBits.GuildMessages,
        discord.GatewayIntentBits.MessageContent,
        discord.GatewayIntentBits.DirectMessages,
      ],
    });

    this.commands = new discord.Collection();
    this.events = new discord.Collection();
    this.cooldowns = new discord.Collection();
    this.config = this.loadConfig();
    this.app = express();
  }

  /**
   * Load configuration from .env file
   */
  loadConfig() {
    return {
      token: process.env.DISCORD_TOKEN,
      prefix: process.env.PREFIX || '!',
      panelUrl: process.env.PANEL_URL,
      panelKey: process.env.PANEL_KEY,
      webPort: process.env.WEB_PORT || 3000,
      ownerId: process.env.OWNER_ID,
      guildId: process.env.GUILD_ID,
    };
  }

  /**
   * Initialize bot
   */
  async initialize() {
    try {
      // Load commands
      await this.loadCommands();

      // Load events
      await this.loadEvents();

      // Setup web server for panel integration
      this.setupWebServer();

      // Login to Discord
      await this.client.login(this.config.token);
    } catch (error) {
      console.error(chalk.red('Initialization failed:'), error);
      throw error;
    }
  }

  /**
   * Load all commands from commands directory
   */
  async loadCommands() {
    const commandsPath = path.join(__dirname, 'commands');

    if (!fs.existsSync(commandsPath)) {
      fs.mkdirSync(commandsPath, { recursive: true });
      console.log(chalk.yellow('⚠ Commands directory created'));
      return;
    }

    const commandFiles = fs
      .readdirSync(commandsPath)
      .filter((file) => file.endsWith('.js'));

    for (const file of commandFiles) {
      const filePath = path.join(commandsPath, file);
      const command = require(filePath);

      if (command.name) {
        this.commands.set(command.name, command);
        console.log(chalk.cyan(`✓ Loaded command: ${command.name}`));
      }
    }
  }

  /**
   * Load all events from events directory
   */
  async loadEvents() {
    const eventsPath = path.join(__dirname, 'events');

    if (!fs.existsSync(eventsPath)) {
      fs.mkdirSync(eventsPath, { recursive: true });
      console.log(chalk.yellow('⚠ Events directory created'));
      return;
    }

    const eventFiles = fs
      .readdirSync(eventsPath)
      .filter((file) => file.endsWith('.js'));

    for (const file of eventFiles) {
      const filePath = path.join(eventsPath, file);
      const event = require(filePath);

      if (event.name && event.execute) {
        this.events.set(event.name, event);

        if (event.once) {
          this.client.once(event.name, (...args) => event.execute(...args, this));
        } else {
          this.client.on(event.name, (...args) => event.execute(...args, this));
        }

        console.log(chalk.cyan(`✓ Loaded event: ${event.name}`));
      }
    }
  }

  /**
   * Setup Express web server for panel API
   */
  setupWebServer() {
    this.app.use(bodyParser.json());

    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.json({ status: 'ok', bot: 'Dark Angel' });
    });

    // Panel API endpoint
    this.app.post('/api/command', (req, res) => {
      const { userId, command, args } = req.body;

      if (!userId || !command) {
        return res.status(400).json({ error: 'Missing userId or command' });
      }

      try {
        const user = this.client.users.cache.get(userId);
        if (!user) {
          return res.status(404).json({ error: 'User not found' });
        }

        // Execute command
        this.executeCommand(command, args, user);
        res.json({ success: true, message: 'Command executed' });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });

    // Start web server
    this.app.listen(this.config.webPort, () => {
      console.log(chalk.green(`✓ Web server running on port ${this.config.webPort}`));
    });
  }

  /**
   * Execute a command
   */
  async executeCommand(commandName, args, user) {
    const command = this.commands.get(commandName);

    if (!command) {
      console.log(chalk.red(`✗ Command not found: ${commandName}`));
      return;
    }

    try {
      await command.execute(user, args, this);
      console.log(chalk.green(`✓ Command executed: ${commandName}`));
    } catch (error) {
      console.error(chalk.red(`✗ Error executing command ${commandName}:`), error);
    }
  }

  /**
   * Get command by name
   */
  getCommand(name) {
    return this.commands.get(name);
  }

  /**
   * Register a new command
   */
  registerCommand(name, execute, options = {}) {
    const command = {
      name,
      execute,
      ...options,
    };

    this.commands.set(name, command);
    return command;
  }
}

module.exports = { BotClient };
