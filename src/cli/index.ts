#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { Mind } from '../mind/index.js';

const program = new Command();

program
  .name('devmind')
  .description('🧠 Self-hostable AI development environment')
  .version('1.0.0');

// Start server
program
  .command('start')
  .description('Start the DevMind server')
  .option('-p, --port <port>', 'Port to listen on', '3000')
  .action(async (options) => {
    console.log(chalk.blue('🧠 Starting DevMind...'));
    console.log(chalk.gray('Server will start on port ' + options.port));
  });

// Analyze code
program
  .command('analyze')
  .description('Analyze code for issues')
  .argument('<file>', 'File to analyze')
  .action(async (file) => {
    const mind = new Mind();
    console.log(chalk.blue(`🔍 Analyzing ${file}...`));
    
    const result = await mind.analyze('// code here');
    
    console.log(chalk.green('\n📊 Analysis Results:'));
    console.log(`   Complexity: ${result.complexity}`);
    console.log(`   Security Score: ${result.securityScore}%`);
  });

// Debug error
program
  .command('debug')
  .description('Debug an error')
  .argument('<error>', 'Error message or file')
  .action(async (error) => {
    const mind = new Mind();
    console.log(chalk.blue('🐛 Debugging...'));
    
    const result = await mind.debug(error);
    
    console.log(chalk.green('\n🔍 Root Cause:'));
    console.log(chalk.yellow(`   ${result.rootCause}`));
    
    console.log(chalk.green('\n💡 Possible Fixes:'));
    result.possibleFixes.forEach(f => console.log(chalk.gray(`   • ${f}`)));
  });

program.parse();
