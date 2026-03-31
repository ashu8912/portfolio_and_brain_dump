---
sidebar_position: 1
title: Control Plane
description: Deep dive into the Kubernetes control plane — API Server, etcd, Scheduler, and Controller Manager.
---

# Control Plane

The control plane is the brain of a Kubernetes cluster. It makes global decisions about the cluster (e.g., scheduling) and detects and responds to cluster events (e.g., starting a new pod when a Deployment's replicas are unsatisfied).

## Components

### kube-apiserver

The API server is the front door to your cluster. Every interaction — `kubectl`, controllers, kubelets — goes through the API server.

- Validates and processes RESTful requests
- Persists state to etcd
- Serves as the hub for authentication, authorization, and admission control

```bash
# Every kubectl command is an API call
kubectl get pods
# is really:
# GET /api/v1/namespaces/default/pods
```

### etcd

A distributed, consistent key-value store that holds **all** cluster state.

- Only the API server talks to etcd directly
- Uses the Raft consensus algorithm for leader election
- Back it up regularly — losing etcd means losing your cluster state

:::caution
Never interact with etcd directly in production. Always go through the API server.
:::

### kube-scheduler

Watches for newly created Pods with no assigned node and selects a node for them to run on.

**Scheduling factors include:**
- Resource requests and limits (CPU, memory)
- Affinity / anti-affinity rules
- Taints and tolerations
- Pod topology spread constraints

### kube-controller-manager

Runs a collection of controller loops, each watching the shared state via the API server and making changes to move the current state toward the desired state.

Key controllers:
| Controller | Responsibility |
|---|---|
| **ReplicaSet controller** | Ensures correct number of pod replicas |
| **Deployment controller** | Manages rollouts and rollbacks |
| **Node controller** | Monitors node health |
| **Job controller** | Runs pods to completion |
| **ServiceAccount controller** | Creates default ServiceAccounts |

### cloud-controller-manager

Embeds cloud-specific control logic. Only present when running on a cloud provider (AWS, GCP, Azure). Handles:
- Node lifecycle (detecting deleted VMs)
- Route configuration
- Load balancer provisioning

## How They Work Together

```
kubectl apply -f deploy.yaml
        │
        ▼
  ┌─────────────┐
  │  API Server  │──────▶ etcd (persist)
  └──────┬──────┘
         │ watch
    ┌────┴─────┐
    ▼          ▼
Scheduler   Controllers
    │          │
    ▼          ▼
 Assign      Reconcile
  node       desired state
```

1. You submit a manifest to the **API server**
2. The API server validates it and stores it in **etcd**
3. The **Scheduler** notices an unscheduled Pod and assigns it to a node
4. The **kubelet** on that node pulls the image and starts the container
5. **Controllers** continuously reconcile the desired vs. actual state
