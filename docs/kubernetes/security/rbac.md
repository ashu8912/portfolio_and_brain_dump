---
sidebar_position: 1
title: RBAC
description: Role-Based Access Control in Kubernetes — Roles, ClusterRoles, and Bindings.
---

# RBAC (Role-Based Access Control)

RBAC controls **who** can do **what** on **which resources** in your cluster. It's enabled by default in all modern Kubernetes distributions.

## Core Concepts

```
Subject (User/Group/ServiceAccount)
    │
    ▼ bound via
RoleBinding / ClusterRoleBinding
    │
    ▼ references
Role / ClusterRole (defines permissions)
```

| Object | Scope | Purpose |
|---|---|---|
| **Role** | Namespace | Grants permissions within a specific namespace |
| **ClusterRole** | Cluster | Grants permissions cluster-wide or on non-namespaced resources |
| **RoleBinding** | Namespace | Binds a Role/ClusterRole to subjects in a namespace |
| **ClusterRoleBinding** | Cluster | Binds a ClusterRole to subjects cluster-wide |

## Creating a Role

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: production
  name: pod-reader
rules:
  - apiGroups: [""]
    resources: ["pods"]
    verbs: ["get", "watch", "list"]
  - apiGroups: [""]
    resources: ["pods/log"]
    verbs: ["get"]
```

### Verbs

| Verb | HTTP Equivalent | Action |
|---|---|---|
| `get` | GET (single) | Read a specific resource |
| `list` | GET (collection) | List resources |
| `watch` | GET (streaming) | Watch for changes |
| `create` | POST | Create a resource |
| `update` | PUT | Replace a resource |
| `patch` | PATCH | Partially modify |
| `delete` | DELETE | Delete a resource |

## Binding a Role

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: read-pods
  namespace: production
subjects:
  - kind: User
    name: jane
    apiGroup: rbac.authorization.k8s.io
  - kind: ServiceAccount
    name: monitoring-sa
    namespace: monitoring
roleRef:
  kind: Role
  name: pod-reader
  apiGroup: rbac.authorization.k8s.io
```

## ClusterRole Example

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: node-viewer
rules:
  - apiGroups: [""]
    resources: ["nodes"]
    verbs: ["get", "list", "watch"]
```

## Best Practices

1. **Principle of least privilege** — only grant what's needed
2. **Use namespaced Roles** over ClusterRoles when possible
3. **Avoid wildcards** (`*`) in production rules
4. **Prefer ServiceAccounts** for automation over user accounts
5. **Audit regularly** — `kubectl auth can-i` is your friend

```bash
# Check if you can do something
kubectl auth can-i create deployments --namespace production

# Check what a ServiceAccount can do
kubectl auth can-i --list --as system:serviceaccount:default:my-sa
```

:::caution
A `ClusterRoleBinding` with `cluster-admin` gives full access to everything. Treat it like root.
:::

## Aggregated ClusterRoles

Kubernetes uses label-based aggregation to compose ClusterRoles:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: monitoring-extras
  labels:
    rbac.authorization.k8s.io/aggregate-to-view: "true"
rules:
  - apiGroups: ["metrics.k8s.io"]
    resources: ["pods", "nodes"]
    verbs: ["get", "list"]
```

This automatically gets merged into the built-in `view` ClusterRole.
