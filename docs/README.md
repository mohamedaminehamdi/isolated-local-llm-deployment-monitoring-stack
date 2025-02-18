# LLM Stack Documentation Site

This directory contains the React-based documentation site for the Isolated Local LLM Deployment & Monitoring Stack, built with [Docusaurus](https://docusaurus.io/).

## 🚀 Quick Start

### Installation

```bash
cd docs
npm install
```

### Local Development

```bash
npm start
```
This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```bash
npm run build
```
This command generates static content into the `build` directory and can be served using any static contents hosting service.

## 📁 Project Structure

```
docs/
├── blog/                   # Blog posts
│   ├── 2024-01-01-welcome.md
│   └── authors.yml
├── docs/                   # Documentation pages
│   ├── intro.md           # Getting Started
│   ├── llm-deployment.md  # LLM Deployment Guide
│   ├── monitoring.md      # Monitoring Stack Setup
│   ├── security.md        # Security & Network Isolation
│   └── troubleshooting.md # Troubleshooting Guide
├── src/
│   ├── components/        # React components
│   ├── css/              # Custom styles
│   └── pages/            # Custom pages (homepage)
├── static/               # Static assets
├── docusaurus.config.ts  # Site configuration
├── sidebars.ts          # Sidebar configuration
└── package.json         # Dependencies
```

## 🎨 Customization

### Theme Colors

The site uses a custom AI/tech-focused color scheme defined in `src/css/custom.css`:

- **Primary**: Indigo/Purple gradients (#4f46e5 to #8b5cf6)
- **Hero Background**: Linear gradient from #667eea to #764ba2
- **Dark Mode**: Optimized for readability with lighter primary colors

### Configuration

Key configuration in `docusaurus.config.ts`:

- **Site Info**: Title, tagline, URL, baseUrl
- **GitHub Integration**: Organization, project name, edit URLs
- **Navigation**: Navbar items, footer links
- **Deployment**: GitHub Pages configuration

