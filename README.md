<!-- Core Badges -->
[![Build](https://img.shields.io/github/actions/workflow/status/1devspace/isolated-local-llm-deployment-monitoring-stack/build.yml?branch=main)](https://github.com/1devspace/isolated-local-llm-deployment-monitoring-stack/actions)
[![Coverage](https://img.shields.io/codecov/c/github/1devspace/isolated-local-llm-deployment-monitoring-stack?logo=codecov)](https://app.codecov.io/gh/1devspace/isolated-local-llm-deployment-monitoring-stack)
[![Version](https://img.shields.io/github/v/release/1devspace/isolated-local-llm-deployment-monitoring-stack?display_name=tag&color=blue)](https://github.com/1devspace/isolated-local-llm-deployment-monitoring-stack/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/1devspace/isolated-local-llm-deployment-monitoring-stack/blob/main/LICENSE)

<!-- Tooling and Stack -->
[![Prometheus](https://img.shields.io/badge/Monitoring-Prometheus-orange?logo=prometheus)](https://prometheus.io)
[![Grafana](https://img.shields.io/badge/Dashboard-Grafana-F46800?logo=grafana&logoColor=white)](https://grafana.com)
[![Ollama](https://img.shields.io/badge/LLM-Ollama-4B0082?logo=data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iIzRiMDA4MiIvPjwvc3ZnPg==)](https://ollama.com)
[![Docker](https://img.shields.io/badge/Containerized-Docker-blue?logo=docker)](https://www.docker.com)
[![Medium](https://img.shields.io/badge/Blog-Medium-black?logo=medium)](https://medium.com/@1devspace/run-your-own-local-llm-with-full-monitoring-no-cloud-no-leaks-no-limits-b5b505da9220)

# 🧠 Isolated Local LLM Deployment & Monitoring Stack

This repository provides a fully automated solution for deploying a **Large Language Model (LLM)** environment on a **local Mac server** using Docker, with strict network isolation and real-time monitoring.

---

## ✨ Stack Components

| Service       | Purpose                                 |
|---------------|-----------------------------------------|
| **Ollama**     | Run LLMs locally (e.g., LLaMA 3)       |
| **Open WebUI** | Chat interface for prompt-response     |
| **Prometheus** | Time-series metrics collection         |
| **Grafana**    | Visual dashboard for metrics           |
| **cAdvisor**   | Container-level resource monitoring    |
| **Node Exporter** | Host-level system metrics           |

---

## 🚀 Getting Started

### Prerequisites

Install Docker:

```bash
brew install --cask docker
open /Applications/Docker.app
```

## 🧱 Step 1: Isolated LLM Environment

### 🔹 Create Isolated Docker Network

```bash
docker network create ollama-net
```

### 🔹 Run Ollama (Local LLM Backend)

```bash
docker run -d \
  --name ollama \
  --network ollama-net \
  -p 11444:11434 \
  -v ollama-data:/root/.ollama \
  ollama/ollama
```

**Details:**

