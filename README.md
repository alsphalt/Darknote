
# 🖤 Dark Angel Bot

A powerful Node.js panel bot for hosting management and server control. Built by **deadnote**.

## ✨ Features

- 🎮 **Discord Integration** - Control servers via Discord DMs
- 📊 **Real-time Monitoring** - Monitor server status and resources
- 🔧 **Command System** - Modular command architecture
- 🌐 **Web API** - REST API for panel integration
- 📝 **Logging System** - Comprehensive logging with file persistence
- 🛡️ **Error Handling** - Robust error handling and recovery
- 📦 **Utilities** - Built-in utilities for database, API, and logging

## 📋 Prerequisites

- Node.js 16.0.0 or higher
- npm or yarn
- Discord Bot Token (from [Discord Developer Portal](https://discord.com/developers/applications))
- Panel API credentials (if using with hosting panel)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/alsphalt/Darknote.git
   cd Darknote
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Configure your .env file**
   ```env
   DISCORD_TOKEN=your_bot_token
   PREFIX=!
   OWNER_ID=your_discord_id
   GUILD_ID=your_server_id
   PANEL_URL=https://your-panel.com
   PANEL_KEY=your_api_key
   WEB_PORT=3000
   ```

5. **Start the bot**
   ```bash
   npm start
   ```

## 📖 Usage

### Commands

| Command | Aliases | Description |
|---------|---------|-------------|
| `!ping` | `!latency` | Check bot latency |
| `!help` | `!commands`, `!h` | Show available commands |
| `!status` | `!info`, `!serverinfo` | Get server/panel status |

### Example: Running Commands

Send a direct message to the bot:

```
!help          # List all commands
!ping          # Check latency
!status        # Get server status
```

## 🏗️ Project Structure

```
Darknote/
├── main.js              # Entry point
├── index.js             # Bot client
├── package.json         # Dependencies
├── .env.example         # Environment variables template
├── commands/            # Command modules
│   ├── ping.js
│   ├── help.js
│   └── status.js
├── events/              # Event handlers
│   ├── ready.js
│   └── messageCreate.js
├── utils/               # Utility modules
│   ├── logger.js        # Logging utility
│   ├── panelApi.js      # Panel API wrapper
│   └── database.js      # Database utility
├── data/                # Data storage
├── logs/                # Log files
└── README.md            # This file
```

## 📝 Creating Custom Commands

1. Create a new file in the `commands/` directory:

```javascript
// commands/mycommand.js
module.exports = {
  name: 'mycommand',
  description: 'My custom command',
  aliases: ['mc'],

  async execute(user, args, bot) {
    await user.send('Command executed!');
  },
};
```

2. The command will be automatically loaded on bot startup.

## 🔌 Creating Custom Events

1. Create a new file in the `events/` directory:

```javascript
// events/myevent.js
module.exports = {
  name: 'myevent',
  once: false,

  execute(client, bot) {
    console.log('Event triggered!');
  },
};
```

## 🌐 Web API Usage

The bot includes a built-in REST API for panel integration:

### Health Check
```bash
GET /health
```

Response:
```json
{
  "status": "ok",
  "bot": "Dark Angel"
}
```

### Execute Command
```bash
POST /api/command
Content-Type: application/json

{
  "userId": "123456789",
  "command": "status",
  "args": []
}
```

Response:
```json
{
  "success": true,
  "message": "Command executed"
}
```

## 📊 Utilities

### Logger

```javascript
const logger = require('./utils/logger.js');

logger.info('Info message');
logger.success('Success message');
logger.warn('Warning message');
logger.error('Error message');
```

### Panel API

```javascript
const PanelAPI = require('./utils/panelApi.js');

const api = new PanelAPI(
  process.env.PANEL_URL,
  process.env.PANEL_KEY
);

const status = await api.getServerStatus(serverId);
await api.sendCommand(serverId, 'say Hello!');
await api.restartServer(serverId);
```

### Database

```javascript
const db = require('./utils/database.js');

// Save data
db.save('users', { user1: { name: 'John' } });

// Load data
const users = db.load('users');

// Delete data
db.delete('users');
```

## 🐛 Troubleshooting

### Bot doesn't respond
- Check if your Discord token is valid
- Ensure the bot has DM permissions
- Check logs for errors

### Panel API errors
- Verify panel URL and API key
- Check network connectivity
- Review API documentation

### Command not found
- Ensure command file is in `commands/` directory
- Check file name matches command name
- Verify the bot has restarted

## 📜 License

This project is licensed under the ISC License.

## 👤 Author

**deadnote** - Created Dark Angel Bot

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## ⭐ Support

If you found this project helpful, consider giving it a star! ⭐

---

**Dark Angel Bot** - Powerful Panel Control for Discord  
Made with ❤️ by deadnote
