---
sidebar_position: 3
---

# Monitoring Stack Setup

Add comprehensive monitoring to your LLM deployment with **Prometheus**, **Grafana**, **cAdvisor**, and **Node Exporter**. Get real-time insights into system performance, resource usage, and container metrics.

## 🎯 Monitoring Components

| Service | Purpose | Port | Dashboard |
|---------|---------|------|-----------|
| **Prometheus** | Metrics collection & alerting | 9090 | [localhost:9090](http://localhost:9090) |
| **Grafana** | Interactive dashboards | 4001 | [localhost:4001](http://localhost:4001) |
| **cAdvisor** | Container metrics | 8082 | [localhost:8082](http://localhost:8082) |
| **Node Exporter** | System metrics | 9100 | Raw metrics endpoint |

## 🔹 Step 1: Create Monitoring Network

Create a separate network for monitoring services:

```bash
docker network create monitor-net
```

This isolates monitoring from the LLM services while allowing metric collection.

## 🔹 Step 2: Configure Prometheus

### Create Configuration File

First, create the Prometheus configuration in your project root:

```yaml title="prometheus.yml"
global:
  scrape_interval: 15s
  evaluation_interval: 15s

rule_files:
  # - "first_rules.yml"
  # - "second_rules.yml"

scrape_configs:
  # Prometheus monitoring itself
  - job_name: 'prometheus'
    static_configs:
      - targets: ['prometheus:9090']

  # Container metrics from cAdvisor
  - job_name: 'cadvisor'
    static_configs:
      - targets: ['cadvisor:8080']

  # Host system metrics from Node Exporter
  - job_name: 'node-exporter'
    static_configs:
      - targets: ['node-exporter:9100']

  # Optional: Monitor your LLM services
  - job_name: 'ollama'
    static_configs:
      - targets: ['host.docker.internal:11444']
    metrics_path: /metrics
    scrape_interval: 30s
```

### Deploy Prometheus

```bash
docker run -d \
  --name prometheus \
  --network monitor-net \
  -p 9090:9090 \
  -v prometheus-data:/prometheus \
  -v $(pwd)/prometheus.yml:/etc/prometheus/prometheus.yml \
  --restart unless-stopped \
  prom/prometheus
```

**Configuration Details:**
- `-v prometheus-data:/prometheus`: Persistent storage for metrics
- `-v $(pwd)/prometheus.yml:/etc/prometheus/prometheus.yml`: Mount config file
- `--restart unless-stopped`: Auto-restart on failure

## 🔹 Step 3: Deploy cAdvisor

Monitor Docker containers and their resource usage:

```bash
docker run -d \
  --name=cadvisor \
  --network monitor-net \
  --volume=/:/rootfs:ro \
  --volume=/var/run:/var/run:ro \
  --volume=/sys:/sys:ro \
  --volume=/var/lib/docker/:/var/lib/docker:ro \
  --publish=8082:8080 \
  --detach=true \
  --device=/dev/kmsg \
  --restart unless-stopped \
  gcr.io/cadvisor/cadvisor:latest
```

