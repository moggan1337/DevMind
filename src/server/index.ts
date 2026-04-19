import express from 'express';
import cors from 'cors';
import chalk from 'chalk';
import { config } from 'dotenv';
import { createApiRouter } from '../api/index.js';
import { Mind } from '../mind/index.js';

// Load environment variables
config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize DevMind
const mind = new Mind({
  providers: process.env.PROVIDERS?.split(',') || ['anthropic'],
  defaultModel: process.env.DEFAULT_MODEL || 'claude-sonnet-4-20250514'
});

// API Routes
app.use('/api', createApiRouter(mind));

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('../web/dist'));
}

// Start server
app.listen(PORT, () => {
  console.log(chalk.blue(`
╔════════════════════════════════════════════════════╗
║                  🧠 DevMind                       ║
║        AI Development Environment                  ║
╚════════════════════════════════════════════════════╝
  `));
  
  console.log(chalk.green(`✅ Server running on http://localhost:${PORT}`));
  console.log(chalk.gray(`   Environment: ${process.env.NODE_ENV || 'development'}`));
  console.log(chalk.gray(`   Mind providers: ${mind.getConfig().providers.join(', ')}`));
  console.log('');
});
