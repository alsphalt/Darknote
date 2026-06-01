/**
 * Logger Utility
 * Centralized logging for the bot
 */

const chalk = require('chalk');
const fs = require('fs-extra');
const path = require('path');
const moment = require('moment');

class Logger {
  constructor() {
    this.logsDir = path.join(__dirname, '../logs');
    fs.ensureDirSync(this.logsDir);
  }

  /**
   * Log info message
   */
  info(message) {
    const timestamp = moment().format('YYYY-MM-DD HH:mm:ss');
    console.log(chalk.blue(`[${timestamp}] ℹ ${message}`));
    this.writeToFile('info', message);
  }

  /**
   * Log success message
   */
  success(message) {
    const timestamp = moment().format('YYYY-MM-DD HH:mm:ss');
    console.log(chalk.green(`[${timestamp}] ✓ ${message}`));
    this.writeToFile('success', message);
  }

  /**
   * Log warning message
   */
  warn(message) {
    const timestamp = moment().format('YYYY-MM-DD HH:mm:ss');
    console.log(chalk.yellow(`[${timestamp}] ⚠ ${message}`));
    this.writeToFile('warn', message);
  }

  /**
   * Log error message
   */
  error(message) {
    const timestamp = moment().format('YYYY-MM-DD HH:mm:ss');
    console.log(chalk.red(`[${timestamp}] ✗ ${message}`));
    this.writeToFile('error', message);
  }

  /**
   * Write log to file
   */
  writeToFile(level, message) {
    const timestamp = moment().format('YYYY-MM-DD HH:mm:ss');
    const logFile = path.join(this.logsDir, `${moment().format('YYYY-MM-DD')}.log`);
    const logMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}\n`;

    fs.appendFileSync(logFile, logMessage);
  }

  /**
   * Clear old logs
   */
  clearOldLogs(daysToKeep = 7) {
    const files = fs.readdirSync(this.logsDir);

    files.forEach((file) => {
      const filePath = path.join(this.logsDir, file);
      const stat = fs.statSync(filePath);
      const now = Date.now();
      const age = now - stat.mtime.getTime();
      const maxAge = daysToKeep * 24 * 60 * 60 * 1000;

      if (age > maxAge) {
        fs.removeSync(filePath);
      }
    });
  }
}

module.exports = new Logger();
