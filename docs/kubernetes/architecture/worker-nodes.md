---
sidebar_position: 2
title: Worker Nodes
description: Understanding kubelet, kube-proxy, the container runtime, and how worker nodes function in a cluster.
---

# Worker Nodes

Worker nodes are the machines (physical or virtual) that actually run your containerized workloads. Each node is managed by the control plane and runs the services necessary to execute Pods.

## Node Components

### kubelet

The primary agent that runs on every node.

- Registers the node with the API server
- Watches for Pods assigned to its node
- Ensures containers described in PodSpecs are running and healthy
- Reports node and pod status back to the API server

```bash
# Check kubelet status on a node
systemctl status kubelet
```

The kubelet does **not** manage containers that were not created by Kubernetes.

### kube-proxy

A network proxy that runs on each node and maintains network rules for Pod communication.

- Implements the `Service` abstraction
- Uses iptables or IPVS rules to forward traffic
- Handles ClusterIP, NodePort, and LoadBalancer service types

:::info
In modern clusters, some CNI plugins (like Cilium) can replace kube-proxy entirely using eBPF.
:::

### Container Runtime

The software responsible for actually running containers. Kubernetes supports any runtime that implements the **Container Runtime Interface (CRI)**.

| Runtime | Notes |
|---|---|
| **containerd** | Default in most distributions (Docker Engine uses containerd under the hood) |
| **CRI-O** | Lightweight, designed specifically for Kubernetes |
| **gVisor** | Adds an extra security layer via a user-space kernel |

## Node Lifecycle

```
Node starts → kubelet registers with API server
         → Marked "Ready" if healthy
         → Scheduler can assign Pods
         → If heartbeat stops → "NotReady" after timeout
         → Pods get evicted after grace period
```

### Node Conditions

The kubelet reports conditions that the scheduler uses:

| Condition | Meaning |
|---|---|
| `Ready` | Node is healthy and can accept pods |
| `MemoryPressure` | Node is running low on memory |
| `DiskPressure` | Node is running low on disk |
| `PIDPressure` | Too many processes on the node |
| `NetworkUnavailable` | Network not configured correctly |

## Resource Management

Every node has allocatable resources:

```bash
kubectl describe node <node-name> | grep -A 6 "Allocatable"
```

The kubelet reserves resources for:
1. **System reserved** — OS daemons (`system-reserved`)
2. **Kube reserved** — Kubernetes daemons (`kube-reserved`)
3. **Eviction threshold** — Buffer before hard eviction

What's left is available for your Pods:

```
Allocatable = Capacity - system-reserved - kube-reserved - eviction-threshold
```

## Node Maintenance

```bash
# Safely drain a node before maintenance
kubectl drain <node> --ignore-daemonsets --delete-emptydir-data

# Re-enable scheduling
kubectl uncordon <node>
```

Using `kubectl drain` respects PodDisruptionBudgets and gracefully evicts pods.
