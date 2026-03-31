---
sidebar_position: 1
title: Introduction to Kubernetes
description: A high-level overview of Kubernetes — what it is, why it matters, and how this section is organized.
---

# Introduction to Kubernetes

Kubernetes (K8s) is an open-source container orchestration platform originally designed by Google and now maintained by the Cloud Native Computing Foundation (CNCF). It automates the deployment, scaling, and management of containerized applications.

## Why Kubernetes?

Running containers on a single machine is straightforward. The hard part starts when you need to:

- **Scale** workloads across multiple nodes
- **Self-heal** — automatically restart or replace failed containers
- **Load balance** traffic across replicas
- **Roll out** updates with zero downtime
- **Manage configuration and secrets** declaratively

Kubernetes solves all of these problems with a declarative API and a rich ecosystem of tools.

## Core Idea

You describe the **desired state** of your application (e.g., "run 3 replicas of my web server") in a YAML manifest, and the Kubernetes control plane continuously works to make the **actual state** match that desired state.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: nginx:1.27
          ports:
            - containerPort: 80
```

## How This Section Is Organized

| Section | What You'll Find |
|---|---|
| **Architecture** | Control plane components, worker node internals |
| **Networking** | CNI plugins, Services, Ingress |
| **Storage** | Persistent Volumes, Storage Classes |
| **Security** | RBAC, Pod Security |
| **Workloads** | Deployments, StatefulSets, and more |

Each page is written as a standalone reference — read them in order or jump to whatever you need.

:::tip
These are my personal notes. They aim to be accurate, but always cross-reference with the [official Kubernetes docs](https://kubernetes.io/docs/home/).
:::
