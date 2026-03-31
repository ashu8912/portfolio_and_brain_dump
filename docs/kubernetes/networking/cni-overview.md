---
sidebar_position: 1
title: CNI Overview
description: How Container Network Interface plugins provide networking to Kubernetes pods.
---

# CNI Overview

The **Container Network Interface (CNI)** is a specification and set of libraries for configuring network interfaces in Linux containers. In Kubernetes, a CNI plugin is responsible for assigning IP addresses to Pods and enabling network connectivity.

## The Problem CNI Solves

Kubernetes requires that:

1. Every Pod gets its own unique IP address
2. Pods on the same node can communicate directly
3. Pods on different nodes can communicate without NAT
4. Agents on a node can communicate with all Pods on that node

The kubelet doesn't handle networking itself — it delegates to a CNI plugin.

## How It Works

```
Pod created → kubelet calls CRI → CRI calls CNI plugin
                                       │
                                       ▼
                              Create veth pair
                              Assign IP from IPAM
                              Configure routes
```

1. The kubelet tells the container runtime to create a Pod sandbox
2. The runtime invokes the CNI plugin via a standardized JSON config
3. The plugin sets up a network namespace, assigns an IP, and configures routes
4. When the Pod is deleted, the plugin cleans up

## Popular CNI Plugins

| Plugin | Approach | Key Feature |
|---|---|---|
| **Calico** | BGP / VXLAN / eBPF | Network policies, large-scale clusters |
| **Cilium** | eBPF | Observability, can replace kube-proxy |
| **Flannel** | VXLAN overlay | Simple, lightweight |
| **Weave Net** | Mesh overlay | Encrypted traffic, easy setup |
| **AWS VPC CNI** | Native VPC IPs | Pods get real VPC IPs |

## Choosing a CNI Plugin

Consider:

- **Network Policies** — Do you need fine-grained pod-to-pod firewall rules? Calico and Cilium excel here. Flannel does not support NetworkPolicy.
- **Performance** — eBPF-based plugins (Cilium) avoid iptables overhead
- **Cloud integration** — Cloud-native CNIs (AWS VPC CNI, Azure CNI) give Pods real cloud IPs
- **Simplicity** — Flannel is the easiest to set up for learning/lab environments

:::tip
For production, **Calico** or **Cilium** are the most common choices. For a homelab or learning cluster, **Flannel** works fine.
:::

## Debugging CNI Issues

```bash
# Check if the CNI plugin is installed
ls /etc/cni/net.d/

# Check pod networking
kubectl exec -it <pod> -- ip addr

# Look for CNI errors in kubelet logs
journalctl -u kubelet | grep -i cni
```
