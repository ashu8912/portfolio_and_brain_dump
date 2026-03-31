---
sidebar_position: 1
title: Persistent Volumes
description: How Kubernetes decouples storage from Pods using PersistentVolumes and PersistentVolumeClaims.
---

# Persistent Volumes

Containers are ephemeral by default — when a Pod dies, its filesystem goes with it. **Persistent Volumes (PV)** and **Persistent Volume Claims (PVC)** decouple storage from pod lifecycle so data survives restarts and rescheduling.

## The Storage Model

```
Administrator provisions → PersistentVolume (PV)
Developer requests      → PersistentVolumeClaim (PVC)
Pod mounts              → PVC
```

- **PV**: A piece of storage provisioned by an admin or dynamically by a StorageClass
- **PVC**: A request for storage by a user/developer
- **Pod**: Mounts the PVC as a volume

## Creating a PersistentVolume

```yaml
apiVersion: v1
kind: PersistentVolume
metadata:
  name: my-pv
spec:
  capacity:
    storage: 10Gi
  accessModes:
    - ReadWriteOnce
  persistentVolumeReclaimPolicy: Retain
  hostPath:
    path: /mnt/data
```

## Creating a PersistentVolumeClaim

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: my-pvc
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 5Gi
```

## Mounting in a Pod

```yaml
spec:
  containers:
    - name: app
      image: nginx
      volumeMounts:
        - mountPath: /data
          name: storage
  volumes:
    - name: storage
      persistentVolumeClaim:
        claimName: my-pvc
```

## Access Modes

| Mode | Abbreviation | Meaning |
|---|---|---|
| ReadWriteOnce | RWO | Single node read-write |
| ReadOnlyMany | ROX | Multiple nodes read-only |
| ReadWriteMany | RWX | Multiple nodes read-write |
| ReadWriteOncePod | RWOP | Single pod read-write (K8s 1.27+) |

:::caution
Not all storage backends support all access modes. Check your CSI driver's documentation.
:::

## Reclaim Policies

What happens to the PV when its PVC is deleted:

| Policy | Behavior |
|---|---|
| **Retain** | PV is kept, data preserved. Manual cleanup required. |
| **Delete** | PV and underlying storage are deleted |
| **Recycle** | Deprecated. Was a basic `rm -rf` of the volume |

## PV Lifecycle

```
Available → Bound (PVC matched) → Released (PVC deleted) → Available/Deleted
```

1. PV is created and enters `Available` state
2. A matching PVC binds to it → `Bound`
3. PVC is deleted → `Released`
4. Based on reclaim policy, PV is either cleaned up or retained
