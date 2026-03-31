---
sidebar_position: 1
title: Deployments
description: Managing stateless applications with Kubernetes Deployments — rolling updates, rollbacks, and scaling.
---

# Deployments

A **Deployment** is the standard way to run stateless applications on Kubernetes. It manages ReplicaSets, which in turn manage Pods, giving you declarative updates, rollbacks, and scaling.

## Basic Deployment

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-server
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api-server
  template:
    metadata:
      labels:
        app: api-server
    spec:
      containers:
        - name: api
          image: myregistry/api:v1.2.0
          ports:
            - containerPort: 8080
          resources:
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              cpu: 500m
              memory: 256Mi
          readinessProbe:
            httpGet:
              path: /healthz
              port: 8080
            initialDelaySeconds: 5
            periodSeconds: 10
```

## Rolling Updates

By default, Deployments use a rolling update strategy:

```yaml
spec:
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 1
```

| Parameter | Meaning |
|---|---|
| `maxUnavailable` | Max pods that can be unavailable during update |
| `maxSurge` | Max pods that can exist above the desired replica count |

### Triggering an Update

```bash
# Update the container image
kubectl set image deployment/api-server api=myregistry/api:v1.3.0

# Or edit the manifest and apply
kubectl apply -f deployment.yaml
```

### Watching the Rollout

```bash
kubectl rollout status deployment/api-server
```

## Rollbacks

```bash
# View rollout history
kubectl rollout history deployment/api-server

# Roll back to the previous revision
kubectl rollout undo deployment/api-server

# Roll back to a specific revision
kubectl rollout undo deployment/api-server --to-revision=2
```

:::tip
Use `--record` flag or annotations to track what caused each rollout.
:::

## Scaling

```bash
# Manual scaling
kubectl scale deployment/api-server --replicas=5

# Autoscaling (requires metrics-server)
kubectl autoscale deployment/api-server --min=2 --max=10 --cpu-percent=70
```

## Deployment vs. Other Workloads

| Workload | Use Case |
|---|---|
| **Deployment** | Stateless apps (web servers, APIs) |
| **StatefulSet** | Stateful apps needing stable identity (databases) |
| **DaemonSet** | One pod per node (log collectors, monitoring agents) |
| **Job / CronJob** | Run-to-completion or scheduled tasks |

## Best Practices

1. **Always set resource requests and limits**
2. **Use readiness and liveness probes**
3. **Set `revisionHistoryLimit`** to control stored ReplicaSets (default: 10)
4. **Use labels consistently** for selection and organization
5. **Pin image tags** — avoid `latest` in production
