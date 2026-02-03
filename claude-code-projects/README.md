# Claude Code Projects

This directory contains isolated projects for Claude Code development.

## Structure

```
claude-code-projects/
├── README.md
├── project-1/
│   ├── .git/          # Git repository
│   └── ...
├── project-2/
│   ├── .git/
│   └── ...
└── ...
```

## Creating a New Project

1. Create a new folder:
   ```bash
   mkdir new-project
   cd new-project
   ```

2. Initialize git:
   ```bash
   git init
   git remote add origin https://github.com/username/repo.git
   ```

3. Start coding with Claude Code:
   ```bash
   claude "your task here"
   ```

## GitHub Integration

### Option 1: GitHub CLI (gh)
```bash
# Install gh CLI (if not installed)
# Then authenticate:
gh auth login

# Create a new repo
gh repo create my-project --public
```

### Option 2: SSH Keys
```bash
# Generate SSH key (if not exists)
ssh-keygen -t ed25519 -C "your@email.com"

# Add to GitHub: https://github.com/settings/keys
```

### Option 3: Personal Access Token
```bash
# Create token at: https://github.com/settings/tokens
# Use HTTPS with token:
git remote add origin https://TOKEN@github.com/username/repo.git
```

## Workflow

1. **Create project folder** → I can do this
2. **Initialize git** → I can do this
3. **Connect to GitHub** → You may need to auth
4. **Develop with Claude Code** → I invoke Claude Code in the project folder
5. **Commit & push** → I can handle git operations

---

## Project Ideas

- [ ] API service
- [ ] CLI tool
- [ ] Web scraper
- [ ] Data analysis script
- [ ] Automation bot

Ready to start a project? Tell me what you want to build!
