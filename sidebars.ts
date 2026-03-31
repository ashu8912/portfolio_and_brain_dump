import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  kubernetesSidebar: [
    {
      type: 'doc',
      id: 'kubernetes/intro',
      label: 'Introduction',
    },
    {
      type: 'category',
      label: 'Architecture',
      collapsible: true,
      collapsed: false,
      items: [
        'kubernetes/architecture/control-plane',
        'kubernetes/architecture/worker-nodes',
      ],
    },
    {
      type: 'category',
      label: 'Networking',
      collapsible: true,
      collapsed: true,
      items: [
        'kubernetes/networking/cni-overview',
        'kubernetes/networking/services-ingress',
      ],
    },
    {
      type: 'category',
      label: 'Storage',
      collapsible: true,
      collapsed: true,
      items: [
        'kubernetes/storage/persistent-volumes',
        'kubernetes/storage/storage-classes',
      ],
    },
    {
      type: 'category',
      label: 'Security',
      collapsible: true,
      collapsed: true,
      items: ['kubernetes/security/rbac'],
    },
    {
      type: 'category',
      label: 'Workloads',
      collapsible: true,
      collapsed: true,
      items: [
        'kubernetes/workloads/deployments',
        'kubernetes/workloads/statefulsets',
      ],
    },
  ],
};

export default sidebars;
