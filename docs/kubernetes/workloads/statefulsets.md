---
sidebar_position: 2
title: StatefulSets
description: Running stateful applications on Kubernetes with stable identities, persistent storage, and ordered operations.
---

# StatefulSets

A **StatefulSet** manages stateful applications that need:

- Stable, unique network identities
- Stable, persistent storage
- Ordered, graceful deployment and scaling

Think of StatefulSets as the answer to "How do I run a database on Kubernetes?"

## StatefulSet vs. Deployment

| Feature | Deployment | StatefulSet |
|---|---|---|
| Pod names | Random (`api-7d9f8b-x4k2j`) | Sequential (`db-0`, `db-1`, `db-2`) |
| Storage | Shared or ephemeral | Dedicated PVC per pod |
| Scaling order | All at once | Ordered (0→1→2) |
| Network identity | Via Service (any pod) | Stable DNS per pod |

## Example StatefulSet

```yaml
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: postgres
spec:
  serviceName: postgres-headless
  replicas: 3
  selector:
    matchLabels:
      app: postgres
  template:
    metadata:
      labels:
        app: postgres
    spec:
      containers:
        - name: postgres
          image: postgres:16
          ports:
            - containerPort: 5432
          volumeMounts:
            - name: data
              mountPath: /var/lib/postgresql/data
          env:
            - name: POSTGRES_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: pg-secret
                  key: password
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes: ["ReadWriteOnce"]
        storageClassName: fast-ssd
        resources:
          requests:
            storage: 20Gi
```

## Headless Service

StatefulSets require a **headless Service** for stable DNS:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: postgres-headless
spec:
  clusterIP: None
  selector:
    app: postgres
  ports:
    - port: 5432
      targetPort: 5432
```

Each Pod gets a DNS entry:
```
postgres-0.postgres-headless.default.svc.cluster.local
postgres-1.postgres-headless.default.svc.cluster.local
postgres-2.postgres-headless.default.svc.cluster.local
```

## Ordering Guarantees

### Deployment (default)

Pods are created sequentially: `pod-0` must be Running and Ready before `pod-1` starts.

### Scaling Down

Pods are terminated in reverse order: `pod-2` → `pod-1` → `pod-0`.

### Parallel Mode

If ordering isn't needed, you can use parallel management:

```yaml
spec:
  podManagementPolicy: Parallel
```

## Volume Claim Templates

Each replica gets its **own** PVC:

```
postgres-0 → data-postgres-0 (PVC)
postgres-1 → data-postgres-1 (PVC)
postgres-2 → data-postgres-2 (PVC)
```

:::caution
When you delete a StatefulSet, the PVCs are **not** automatically deleted. This is a safety measure to protect your data.
:::

## Update Strategies

| Strategy | Behavior |
|---|---|
| `RollingUpdate` | Updates pods in reverse order (default) |
| `OnDelete` | Only updates pods when manually deleted |

### Partitioned Rolling Update

```yaml
spec:
  updateStrategy:
    type: RollingUpdate
    rollingUpdate:
      partition: 2
```

Only Pods with ordinal >= partition are updated. Useful for canary deployments.

## When to Use StatefulSets

- Databases (PostgreSQL, MySQL, MongoDB)
- Message queues (Kafka, RabbitMQ)
- Distributed systems needing leader election
- Anything requiring stable storage per instance
