# Ashu's Brain Dump

Personal portfolio, blog, and knowledge base built with [Docusaurus](https://docusaurus.io/).

**Live at:** [ashughildiyal.cloud](https://ashughildiyal.cloud)

## Local Development

```bash
npm install
npm start
```

Opens a local dev server at `http://localhost:3000` with hot reload.

## Build

```bash
npm run build
```

Generates static output in `build/`.

## Project Structure

```
src/pages/        → Homepage, contact page
src/components/   → React components (Hero, About, Skills, Projects)
blog/             → Blog posts (write Markdown here)
docs/kubernetes/  → Kubernetes notes (structured docs)
deploy/           → Nginx config + VPS setup script
```

## Deployment

Merging to `main` triggers a GitHub Actions workflow that builds the site and deploys it to the VPS via SSH.

### First-time VPS setup

```bash
# SSH into your VPS, clone the repo, then:
bash deploy/setup-vps.sh
```

### Required GitHub Secrets

| Secret | Value |
|---|---|
| `VPS_HOST` | Your VPS IP address |
| `VPS_USER` | SSH username |
| `VPS_SSH_KEY` | Private SSH key (the full PEM content) |
