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
        
