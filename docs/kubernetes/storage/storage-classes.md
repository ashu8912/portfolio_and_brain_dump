---
sidebar_position: 2
title: Storage Classes
description: Dynamic provisioning of storage in Kubernetes using StorageClasses.
---

# Storage Classes

Manually creating PersistentVolumes doesn't scale. **StorageClasses** enable dynamic provisioning — when a PVC is created, Kubernetes automatically provisions the backing storage.

## How It Works

```
PVC created (references StorageClass)
       │
       ▼
StorageClass triggers provisioner
       │
       ▼
Provisioner creates PV + actual storage
       │
       ▼
PVC binds to new PV automatically
```

## Defining a StorageClass

```yaml
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast-ssd
provisioner: ebs.csi.aws.com
parameters:
  type: gp3
  iopsPerGB: "50"
reclaimPolicy: Delete
allowVolumeExpansion: true
volumeBindingMode: WaitForFirstConsumer
```

### Key Fields

| Field | Purpose |
|---|---|
| `provisioner` | Which CSI driver creates the storage |
| `parameters` | Backend-specific settings (disk type, IOPS, etc.) |
| `reclaimPolicy` | What happens when PVC is deleted (`Delete` or `Retain`) |
| `allowVolumeExpansion` | Whether PVCs can be resized |
| `volumeBindingMode` | `Immediate` or `WaitForFirstConsumer` |

## Using a StorageClass

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: app-data
spec:
  accessModes:
    - ReadWriteOnce
  storageClassName: fast-ssd
  resources:
    requests:
      storage: 20Gi
```

## Volume Binding Modes

| Mode | Behavior |
|---|---|
| **Immediate** | PV is provisioned as soon as PVC is created |
| **WaitForFirstConsumer** | PV provisioning is delayed until a Pod using the PVC is scheduled |

:::tip
`WaitForFirstConsumer` is almost always preferred — it ensures the volume is created in the same availability zone as the Pod.
:::

## Default StorageClass

Mark a StorageClass as default so PVCs without a `storageClassName` use it:

```yaml
metadata:
  annotations:
    storageclass.kubernetes.io/is-default-class: "true"
```

```bash
# Check which StorageClass is the default
kubectl get sc
# The default one is marked with (default)
```

## Common Provisioners

| Cloud | Provisioner | Notes |
|---|---|---|
| AWS | `ebs.csi.aws.com` | EBS volumes (gp3, io2, etc.) |
| GCP | `pd.csi.storage.gke.io` | Persistent Disks |
| Azure | `disk.csi.azure.com` | Azure Managed Disks |
| On-prem | `rancher.io/local-path` | Local path provisioner |
| NFS | `nfs.csi.k8s.io` | Network file system |

## Expanding Volumes

If `allowVolumeExpansion: true` is set on the StorageClass:

```bash
# Edit the PVC to request more storage
kubectl patch pvc app-data -p '{"spec":{"resources":{"requests":{"storage":"50Gi"}}}}'
```

Some CSI drivers support online expansion (no Pod restart needed), others require the Pod to be restarted.
