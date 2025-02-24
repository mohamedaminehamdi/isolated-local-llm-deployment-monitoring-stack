---
sidebar_position: 2
---

# LLM Deployment Guide

This guide covers deploying and configuring the LLM components: **Ollama** (the LLM runtime) and **Open WebUI** (the chat interface).

## 🔹 Step 1: Isolated Docker Network

Create a dedicated network for the LLM components to ensure isolation:

```bash
docker network create ollama-net
```

**Why isolation matters:**
- Keeps LLM containers separate from other services
- Enables secure internal communication
- Prevents unauthorized access to LLM services

## 🔹 Step 2: Deploy Ollama (LLM Backend)

Ollama serves as the backend that runs the actual language models:

```bash
docker run -d \
  --name ollama \
  --network ollama-net \
  -p 127.0.0.1:11444:11434 \
  -v ollama-data:/root/.ollama \
  ollama/ollama
```

### Configuration Details:

| Parameter | Purpose |
|-----------|---------|
| `--network ollama-net` | Isolated network for LLM services |
| `-p 127.0.0.1:11444:11434` | Expose API only to localhost (security) |
| `-v ollama-data:/root/.ollama` | Persistent storage for models |

### Verify Ollama is Running:

```bash
curl http://localhost:11444/api/version
```

Expected response:
```json
{"version":"0.1.x"}
```

## 🔹 Step 3: Download Language Models

### Download LLaMA 3 (Recommended)

```bash
docker exec -it ollama ollama pull llama3
```

### Available Models

| Model | Size | Best For | Command |
|-------|------|----------|---------|
| **LLaMA 3** | ~4.7GB | General conversations | `ollama pull llama3` |
| **Code Llama** | ~3.8GB | Code generation | `ollama pull codellama` |
| **Mistral** | ~4.1GB | Fast responses | `ollama pull mistral` |
| **Vicuna** | ~3.9GB | Instruction following | `ollama pull vicuna` |

