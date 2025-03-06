---
sidebar_position: 5
---

# Troubleshooting Guide

This guide covers common issues and solutions for the Isolated Local LLM Deployment & Monitoring Stack.

## 🚨 Quick Diagnostics

### Health Check Script

Run this script to quickly diagnose common issues:

```bash
#!/bin/bash
# health-check.sh

echo "=== LLM Stack Health Check ==="

# Check Docker daemon
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker daemon not running"
    echo "Solution: Start Docker Desktop or run 'sudo systemctl start docker'"
    exit 1
else
    echo "✅ Docker daemon running"
fi

# Check networks
echo -e "\n🌐 Networks:"
for network in ollama-net monitor-net; do
    if docker network ls | grep -q "$network"; then
        echo "✅ $network exists"
    else
        echo "❌ $network missing - run: docker network create $network"
    fi
done

# Check containers
echo -e "\n📦 Containers:"
containers=("ollama" "open-webui" "prometheus" "grafana" "cadvisor" "node-exporter")
for container in "${containers[@]}"; do
    if docker ps | grep -q "$container"; then
        echo "✅ $container running"
    elif docker ps -a | grep -q "$container"; then
        echo "⚠️  $container exists but stopped"
        echo "   Run: docker start $container"
    else
        echo "❌ $container not found"
    fi
done

# Check ports
echo -e "\n🔌 Ports:"
ports=("11444:Ollama" "8081:WebUI" "9090:Prometheus" "4001:Grafana")
for port_info in "${ports[@]}"; do
    port=${port_info%:*}
    service=${port_info#*:}
    if netstat -tln | grep -q ":$port "; then
        echo "✅ Port $port ($service) listening"
    else
        echo "❌ Port $port ($service) not listening"
    fi
done

echo -e "\n=== Health Check Complete ==="
```

## 🔄 LLM Stack Issues

### Ollama Problems

#### **Issue**: Ollama container won't start

**Symptoms:**
```bash
docker logs ollama
# Error: failed to start server: bind: address already in use
```

**Solutions:**

1. **Check port conflicts:**
```bash
# Find what's using port 11444
lsof -i :11444
sudo fuser -k 11444/tcp  # Kill process using port

# Or use different port
docker run -d --name ollama -p 127.0.0.1:11445:11434 ollama/ollama
```

2. **Check Docker socket permissions:**
```bash
# Fix Docker permissions (Linux)
sudo usermod -aG docker $USER
newgrp docker

# Restart Docker service
sudo systemctl restart docker
```

3. **Clear container if corrupted:**
```bash
docker stop ollama
docker rm ollama
docker run -d --name ollama --network ollama-net -p 127.0.0.1:11444:11434 -v ollama-data:/root/.ollama ollama/ollama
```

#### **Issue**: Model download fails

**Symptoms:**
```bash
docker exec ollama ollama pull llama3
# Error: failed to download model
```

**Solutions:**

1. **Check internet connectivity:**
```bash
docker exec ollama ping -c 3 ollama.ai
```

2. **Check disk space:**
```bash
docker system df
df -h /var/lib/docker
```

3. **Manual download with verbose output:**
```bash
docker exec ollama ollama pull llama3 --verbose
```

4. **Clear corrupted download:**
```bash
docker exec ollama rm -rf /root/.ollama/models/llama3
docker exec ollama ollama pull llama3
```

