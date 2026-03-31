---
sidebar_position: 2
title: Services & Ingress
description: How Kubernetes exposes applications internally and externally using Services and Ingress.
---

# Services & Ingress

Pods are ephemeral — they get created, destroyed, and rescheduled with new IP addresses. **Services** provide a stable endpoint to reach a set of Pods. **Ingress** exposes HTTP/HTTPS routes from outside the cluster.

## Services

A Service selects Pods via label selectors and provides a stable virtual IP (ClusterIP).

```yaml
apiVersion: v1
kind: Service
metadata:
  name: web-service
spec:
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 8080
  type: ClusterIP
```

### Service Types

| Type | Scope | Use Case |
|---|---|---|
| **ClusterIP** | Internal only | Default. Microservice-to-microservice communication |
| **NodePort** | External via node IP | Quick testing, exposes a port (30000-32767) on every node |
| **LoadBalancer** | External via cloud LB | Production external access on cloud providers |
| **ExternalName** | DNS alias | Points to an external DNS name (CNAME) |

### How ClusterIP Works

```
Client Pod → ClusterIP (virtual) → kube-proxy rules → Backend Pod
```

kube-proxy (or its replacement) programs iptables/IPVS rules that intercept traffic to the ClusterIP and distribute it across healthy backend Pods.

### Headless Services

Setting `clusterIP: None` creates a headless Service — DNS returns the individual Pod IPs instead of a virtual IP. Useful for StatefulSets where clients need to reach specific Pods.

```yaml
spec:
  clusterIP: None
  selector:
    app: database
```

## Ingress

Ingress is a Kubernetes API object that manages external HTTP/HTTPS access to services. It requires an **Ingress Controller** running in the cluster.

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: web-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
spec:
  ingressClassName: nginx
  rules:
    - host: app.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: web-service
                port:
                  number: 80
  tls:
    - hosts:
        - app.example.com
      secretName: tls-secret
```

### Popular Ingress Controllers

| Controller | Notes |
|---|---|
| **NGINX Ingress** | Most widely used, battle-tested |
| **Traefik** | Auto-discovery, Let's Encrypt built in |
| **HAProxy** | High performance |
| **Istio Gateway** | Part of the Istio service mesh |
| **Cilium Ingress** | eBPF-powered, no sidecar needed |

### Ingress vs. Gateway API

The newer **Gateway API** is the successor to Ingress, offering:
- Role-oriented design (infra vs. app teams)
- Support for TCP/UDP (not just HTTP)
- More expressive routing rules
- Better multi-tenancy

:::info
The Gateway API is becoming the standard. If you're starting a new project, consider adopting it over classic Ingress.
:::
