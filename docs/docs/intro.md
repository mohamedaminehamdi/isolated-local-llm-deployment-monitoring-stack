---
sidebar_position: 1
---

# Getting Started

Welcome to the **Isolated Local LLM Deployment & Monitoring Stack**! This guide will help you deploy a complete Large Language Model (LLM) environment on your local machine with Docker, featuring strict network isolation and comprehensive monitoring.

## 🎯 What You'll Get

- **Ollama**: Local LLM runtime (supports LLaMA 3, Code Llama, and more)
- **Open WebUI**: Beautiful chat interface for interacting with your models
- **Prometheus**: Time-series metrics collection and alerting
- **Grafana**: Interactive dashboards and visualizations
- **cAdvisor**: Container-level resource monitoring
- **Node Exporter**: Host-level system metrics

## 📋 Prerequisites

Before you begin, ensure you have:

### Required Software

- **Docker Desktop**: The foundation of our containerized deployment
  ```bash
  brew install --cask docker
  open /Applications/Docker.app
  ```

### System Requirements

- **macOS**: 10.15 or later (Intel or Apple Silicon)
- **Memory**: At least 8GB RAM (16GB recommended for larger models)
- **Storage**: 20GB free space (models can be large)
- **Network**: No internet required after initial setup (air-gapped compatible)

