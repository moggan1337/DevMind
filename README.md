# DevMind

> 🧠 Self-hostable AI development environment - code, debug, and ship with AI

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg)](package.json)
[![TypeScript](https://img.shields.io/badge/typescript-5.0-blue.svg)](package.json)
[![Stars](https://img.shields.io/github/stars/moggan1337/DevMind)](https://github.com/moggan1337/DevMind/stargazers)
[![Last Commit](https://img.shields.io/github/last-commit/moggan1337/DevMind)](https://github.com/moggan1337/DevMind/commits)

## 🚀 Overview

DevMind is a self-hostable AI development environment that brings intelligent code assistance, debugging, and deployment capabilities to your own infrastructure. Built for teams and individuals who want the power of AI-assisted development without sacrificing privacy or control.

### Why DevMind?

| Traditional IDE | DevMind |
|----------------|---------|
| Manual debugging | AI-powered debugging |
| Generic autocomplete | Context-aware suggestions |
| No deployment guidance | Integrated CI/CD suggestions |
| Single-user focus | Team collaboration ready |
| Cloud-only options | Fully self-hostable |

## ✨ Features

### 🧠 Intelligent Code Assistance

- **Context-Aware Completions** - Understands your entire codebase
- **Smart Refactoring** - AI suggests improvements
- **Documentation Generation** - Auto-generate docs from code
- **Code Explanation** - Understand any code instantly

### 🐛 Debugging Assistant

- **Error Analysis** - Intelligent error explanations
- **Stack Trace Navigation** - Walk through bugs with AI guidance
- **Fix Suggestions** - Get proposed fixes with explanations
- **Performance Insights** - Identify bottlenecks

### 🚀 Deployment Intelligence

- **Dockerfile Generation** - Containerize your apps
- **CI/CD Templates** - GitHub Actions, GitLab CI, Jenkins
- **Environment Config** - Production-ready configurations
- **Health Checks** - Deployment validation

### 👥 Team Features

- **Shared Context** - Team-wide code knowledge
- **Code Review Automation** - AI-assisted reviews
- **Style Enforcement** - Consistent code standards
- **Knowledge Base** - Team documentation hub

## 📦 Installation

### Prerequisites

- Node.js 18+
- Docker (optional, for containerized deployment)
- Redis (optional, for caching)
- PostgreSQL or SQLite (for data persistence)

### Quick Start (Development)

```bash
# Clone the repository
git clone https://github.com/moggan1337/DevMind.git
cd DevMind

# Install dependencies
npm install

# Copy environment configuration
cp .env.example .env

# Edit .env with your API keys and configuration
nano .env

# Start the development server
npm run dev
```

### Docker Deployment

```bash
# Build the Docker image
docker build -t devmind .

# Run with Docker Compose
docker-compose up -d

# Or run directly
docker run -p 3000:3000 \
  -e DATABASE_URL=your-db-url \
  -e REDIS_URL=your-redis-url \
  -e ANTHROPIC_API_KEY=your-key \
  devmind
```

## 💻 Usage

### Web Interface

1. Open `http://localhost:3000` in your browser
2. Connect to your codebase (local or remote repository)
3. Start coding with AI assistance

### CLI

```bash
# Start DevMind server
devmind start

# Connect to a project
devmind connect ./my-project

# Analyze code
devmind analyze

# Debug an error
devmind debug ./error-log.txt

# Generate Docker setup
devmind dockerize

# Create CI/CD pipeline
devmind setup-ci --provider github-actions
```

### API Endpoints

```
POST /api/chat          - Send message to AI assistant
POST /api/analyze       - Analyze code for issues
POST /api/debug         - Debug an error or issue
POST /api/generate      - Generate code/templates
GET  /api/health        - Health check
GET  /api/projects      - List connected projects
POST /api/projects      - Connect a new project
```

## ⚙️ Configuration

### Environment Variables

```bash
# Server
PORT=3000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/devmind
DATABASE_TYPE=postgres  # or 'sqlite'

# Redis (optional)
REDIS_URL=redis://localhost:6379

# AI Providers
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
MINIMAX_API_KEY=sk-...
OLLAMA_BASE_URL=http://localhost:11434

# Security
JWT_SECRET=your-secret-key
SESSION_SECRET=your-session-secret

# Features
ENABLE_TEAM_FEATURES=true
ENABLE_TELEMETRY=false
MAX_FILE_SIZE=1000000
```

### Configuration File

Create `devmind.config.json` in your project:

```json
{
  "mind": {
    "providers": ["anthropic", "openai"],
    "defaultModel": "claude-sonnet-4-20250514",
    "temperature": 0.7,
    "maxTokens": 4096
  },
  "features": {
    "autocomplete": true,
    "debugging": true,
    "deployment": true,
    "teamFeatures": false
  },
  "limits": {
    "maxProjects": 10,
    "maxFileSize": "10MB",
    "rateLimit": 100
  }
}
```

## 🏗️ Architecture

```
DevMind/
├── src/
│   ├── server/         # Express server
│   ├── api/           # API routes
│   ├── mind/          # AI brain
│   ├── agents/        # Specialized agents
│   ├── tools/         # Built-in tools
│   ├── services/      # Business logic
│   ├── models/        # Database models
│   ├── plugins/        # Plugin system
│   └── utils/         # Utilities
├── web/              # Web interface
├── cli/              # CLI application
├── config/           # Configuration
├── docker/           # Docker files
└── tests/            # Test suites
```

### Core Components

| Component | Description |
|-----------|-------------|
| `Mind` | AI orchestration and context management |
| `Agents` | Specialized task handlers |
| `Tools` | Code analysis, debugging, generation |
| `Services` | Business logic layer |
| `API` | REST API endpoints |

## 🔌 Plugin System

Extend DevMind with custom plugins:

```javascript
// plugins/my-plugin/index.js
export default {
  name: 'my-plugin',
  version: '1.0.0',
  
  hooks: {
    beforeAnalyze: async (code) => {
      // Custom pre-analysis
      return code;
    },
    
    afterGenerate: async (result) => {
      // Custom post-generation
      return result;
    }
  },
  
  commands: [
    {
      name: 'my-command',
      description: 'Custom command',
      handler: async (args) => {
        return { success: true };
      }
    }
  ]
};
```

## 🔒 Security

### Self-Hosting Benefits

- **Data Privacy** - Your code never leaves your infrastructure
- **No Telemetry** - Optional telemetry, off by default
- **Custom Authentication** - Integrate with your identity provider
- **Audit Logging** - Track all AI access

### Best Practices

```bash
# Use environment variables for secrets
export JWT_SECRET=$(openssl rand -hex 32)
export DATABASE_URL=postgresql://user:pass@host:port/db

# Enable SSL in production
export SSL_ENABLED=true
export SSL_CERT_PATH=/path/to/cert.pem
export SSL_KEY_PATH=/path/to/key.pem
```

## 📊 Monitoring

### Health Checks

```bash
# Check DevMind health
curl http://localhost:3000/api/health

# Response
{
  "status": "healthy",
  "version": "1.0.0",
  "uptime": 3600,
  "models": {
    "anthropic": "connected",
    "openai": "connected"
  }
}
```

### Logging

Logs are stored in `logs/devmind.log`:

```bash
# View recent logs
tail -f logs/devmind.log

# Search logs
grep "ERROR" logs/devmind.log
```

## 🧪 Development

### Setup Development Environment

```bash
# Clone and install
git clone https://github.com/moggan1337/DevMind.git
cd DevMind
npm install

# Setup database
npm run db:setup

# Start development
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

### Project Structure

```
DevMind/
├── src/
│   ├── server/         # Express.js server setup
│   ├── api/           # REST API routes
│   │   ├── chat.ts    # AI chat endpoint
│   │   ├── analyze.ts # Code analysis
│   │   ├── debug.ts   # Debugging assistance
│   │   └── projects.ts # Project management
│   ├── mind/          # AI brain
│   │   ├── context.ts  # Context management
│   │   ├── reasoning.ts # Reasoning engine
│   │   └── memory.ts   # Memory system
│   ├── agents/       # AI agents
│   │   ├── debugger.ts
│   │   ├── reviewer.ts
│   │   └── coder.ts
│   └── utils/
├── web/              # React frontend
├── cli/              # CLI application
└── tests/            # Tests
```

## 📚 Documentation

- [Installation Guide](./docs/installation.md)
- [Configuration Reference](./docs/configuration.md)
- [API Documentation](./docs/api.md)
- [Plugin Development](./docs/plugins.md)
- [Deployment Guide](./docs/deployment.md)
- [Troubleshooting](./docs/troubleshooting.md)

## 🤝 Contributing

Contributions are welcome! Please:

1. Read our [Contributing Guidelines](./CONTRIBUTING.md)
2. Fork the repository
3. Create a feature branch
4. Make your changes
5. Run tests
6. Submit a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Add tests for new features
- Update documentation
- Keep commits atomic
- Use conventional commits

## 📋 Roadmap

### v1.1 (Planned)
- [ ] VS Code extension
- [ ] JetBrains plugin
- [ ] GitHub Actions integration
- [ ] GitLab integration

### v1.2 (Planned)
- [ ] Real-time collaboration
- [ ] Team knowledge base
- [ ] Advanced code search
- [ ] Dependency analysis

### v2.0 (Future)
- [ ] Autonomous coding agents
- [ ] Natural language project setup
- [ ] Automated refactoring
- [ ] Performance optimization AI

## 🐛 Troubleshooting

### Common Issues

**Server won't start**
```bash
# Check port availability
lsof -i :3000

# Check environment variables
cat .env
```

**AI provider errors**
```bash
# Verify API keys
echo $ANTHROPIC_API_KEY

# Test connection
npm run test:providers
```

**Database connection failed**
```bash
# Check database URL
echo $DATABASE_URL

# Run migrations
npm run db:migrate
```

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- Built with TypeScript + Node.js
- Powered by Claude, GPT-4, and open-source models
- Inspired by the future of AI-assisted development

## 🔗 Related Projects

- [ArtisanCode](https://github.com/moggan1337/ArtisanCode) - Open-source AI coding assistant
- [SwarmCoder](https://github.com/moggan1337/SwarmCoder) - Multi-agent swarm for code generation

---

<p align="center">
  Built with ❤️ for the developer community<br>
  <a href="https://github.com/moggan1337">@moggan1337</a>
</p>
