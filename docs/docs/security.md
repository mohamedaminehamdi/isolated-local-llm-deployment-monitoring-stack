---
sidebar_position: 4
---

# Security & Network Isolation

This guide explains the security features and network isolation mechanisms that make this LLM stack suitable for sensitive environments, including air-gapped deployments.

## 🔒 Security Overview

### Key Security Features

- **Network Isolation**: Services run in isolated Docker networks
- **Localhost-only Binding**: No external network exposure
- **Air-gapped Compatible**: No mandatory internet dependencies
- **Container Isolation**: Process and filesystem isolation via Docker
- **Persistent Data Encryption**: Optional volume encryption support

## 🌐 Network Architecture

### Isolated Networks

The stack uses two separate Docker networks to prevent unauthorized access:

```bash
# LLM Network (ollama-net)
docker network create ollama-net

# Monitoring Network (monitor-net)  
docker network create monitor-net
```

### Network Topology

```mermaid
graph TB
    subgraph "Host System"
        subgraph "ollama-net"
            A[Ollama<br/>Port: 11434 internal]
            B[Open WebUI<br/>Port: 8080 internal]
            A <--> B
        end
        
        subgraph "monitor-net"
            C[Prometheus<br/>Port: 9090 internal]
            D[Grafana<br/>Port: 3000 internal]
            E[cAdvisor<br/>Port: 8080 internal]
            F[Node Exporter<br/>Port: 9100 internal]
            C <--> D
            C <--> E
            C <--> F
        end
        
        subgraph "Host Ports (Localhost Only)"
            G[127.0.0.1:11444 → Ollama]
            H[127.0.0.1:8081 → WebUI]
            I[127.0.0.1:9090 → Prometheus]
            J[127.0.0.1:4001 → Grafana]
        end
    end
    
    K[External Network] -.->|Blocked| G
    K -.->|Blocked| H
    K -.->|Blocked| I
    K -.->|Blocked| J
```

## 🛡️ Security Mechanisms

### 1. Localhost-only Port Binding

All services are bound only to `127.0.0.1`, preventing external access:

```bash
# ✅ Secure: Localhost only
-p 127.0.0.1:11444:11434

# ❌ Insecure: All interfaces
-p 11444:11434
```

**Verification:**
```bash
# Check port bindings
netstat -tlnp | grep -E "(11444|8081|9090|4001)"

# Expected output shows 127.0.0.1 only:
# tcp 0 0 127.0.0.1:11444 0.0.0.0:* LISTEN
```

### 2. Container Network Isolation

Services communicate through internal Docker networks, not the host:

```bash
# Internal communication (secure)
OLLAMA_BASE_URL=http://ollama:11434

# External communication (avoided)
# OLLAMA_BASE_URL=http://localhost:11444
```

### 3. Process Isolation

Each service runs in its own container with limited privileges:

```bash
# Run containers with security options
docker run --security-opt no-new-privileges:true \
           --read-only \
           --tmpfs /tmp \
           your-image
```

## 🔐 Access Control

### Default Authentication

**Open WebUI:**
- Requires user account creation on first access
- Supports multiple user accounts
- Chat history isolated per user
- Admin controls for user management

**Grafana:**
- Default: `admin` / `admin`
- Change password on first login
- Role-based access control available
- Dashboard sharing controls

**Prometheus:**
- No authentication by default
- Network isolation provides security
- Can add authentication via reverse proxy

### Enhanced Security Setup

For production or sensitive environments:

```bash
# 1. Create dedicated user for containers
sudo useradd -r -s /bin/false llm-user

# 2. Run containers with specific user
docker run -d \
  --name ollama \
  --user $(id -u llm-user):$(id -g llm-user) \
  --network ollama-net \
  -p 127.0.0.1:11444:11434 \
  ollama/ollama

# 3. Set proper file permissions
sudo chown -R llm-user:llm-user /var/lib/docker/volumes/ollama-data
```

## 🏰 Air-gapped Deployment

### Prerequisites for Offline Installation

1. **Download Docker images** on internet-connected machine:
```bash
# Pull all required images
docker pull ollama/ollama:latest
docker pull ghcr.io/open-webui/open-webui:main
docker pull prom/prometheus:latest
docker pull grafana/grafana:latest
docker pull gcr.io/cadvisor/cadvisor:latest
docker pull prom/node-exporter:latest

# Save images to files
docker save -o ollama.tar ollama/ollama:latest
docker save -o webui.tar ghcr.io/open-webui/open-webui:main
docker save -o prometheus.tar prom/prometheus:latest
docker save -o grafana.tar grafana/grafana:latest
docker save -o cadvisor.tar gcr.io/cadvisor/cadvisor:latest
docker save -o node-exporter.tar prom/node-exporter:latest
```

2. **Transfer to air-gapped system** via secure media

3. **Load images** on air-gapped system:
```bash
# Load all images
docker load -i ollama.tar
docker load -i webui.tar
docker load -i prometheus.tar
docker load -i grafana.tar
docker load -i cadvisor.tar
docker load -i node-exporter.tar
```

### Pre-download Models

Download models on internet-connected system:

```bash
# Run Ollama temporarily
docker run -d --name ollama-temp -v ollama-models:/root/.ollama ollama/ollama

# Download models
docker exec ollama-temp ollama pull llama3
docker exec ollama-temp ollama pull codellama
docker exec ollama-temp ollama pull mistral

# Stop and backup model data
docker stop ollama-temp
docker run --rm -v ollama-models:/data -v $(pwd):/backup alpine tar czf /backup/models.tar.gz -C /data .

# Transfer models.tar.gz to air-gapped system
```

Restore on air-gapped system:
```bash
# Create volume and restore models
docker volume create ollama-data
docker run --rm -v ollama-data:/data -v $(pwd):/backup alpine tar xzf /backup/models.tar.gz -C /data
```

## 🔍 Security Monitoring

### Log Analysis

Monitor security-relevant events:

```bash
# Container security events
docker logs ollama 2>&1 | grep -i "error\|fail\|unauthorized"

# System security logs
sudo tail -f /var/log/syslog | grep -i docker

# Network connection monitoring
sudo netstat -tulnp | grep -E "(11444|8081|9090|4001)"
```

### Prometheus Security Metrics

Add security monitoring queries:

```promql
# Failed authentication attempts (if auth enabled)
increase(http_requests_total{code="401"}[5m])

# Unusual network activity
rate(container_network_transmit_bytes_total[5m]) > 1000000

# Container restarts (potential security issues)
increase(container_start_time_seconds[5m]) > 0
```

### Grafana Security Dashboard

Create alerts for security events:

```json
{
  "alert": {
    "name": "Unauthorized Access Attempt",
    "conditions": [
      {
        "query": {
          "expr": "increase(http_requests_total{code=\"401\"}[5m]) > 5"
        }
      }
    ],
    "executionErrorState": "alerting",
    "noDataState": "no_data",
    "for": "1m"
  }
}
```

