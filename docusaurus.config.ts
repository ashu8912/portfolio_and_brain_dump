import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Ashu Ghildiyal',
  tagline: 'Engineer. Builder. Cloud Native.',
  favicon: 'img/favicon.ico',

  url: 'https://ashughildiyal.cloud',
  baseUrl: '/',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'blogs/kubernetes',
          path: 'docs',
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          breadcrumbs: true,
        },
        blog: {
          routeBasePath: 'blogs',
          path: 'blog',
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          blogTitle: "Ashu's Blog",
          blogDescription: 'Thoughts on cloud engineering, Kubernetes, and software.',
          postsPerPage: 10,
          blogSidebarTitle: 'Recent Posts',
          blogSidebarCount: 'ALL',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/og-banner.png',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Ashu Ghildiyal',
      logo: {
        alt: 'AG',
        src: 'img/logo.svg',
      },
      items: [
        {
          to: '/',
          label: 'Home',
          position: 'left',
          activeBaseRegex: '^/$',
        },
        {
          to: '/blogs',
          label: 'Blog',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'kubernetesSidebar',
          position: 'left',
          label: 'Kubernetes',
        },
        {
          to: '/contact',
          label: 'Contact',
          position: 'left',
        },
        {
          href: 'https://github.com/ashughildiyal',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Site',
          items: [
            { label: 'Home', to: '/' },
            { label: 'Blog', to: '/blogs' },
            { label: 'Kubernetes Notes', to: '/blogs/kubernetes/intro' },
          ],
        },
        {
          title: 'Connect',
          items: [
            { label: 'GitHub', href: 'https://github.com/ashughildiyal' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/ashughildiyal' },
            { label: 'Contact', to: '/contact' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'RSS Feed', to: '/blogs/rss.xml' },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Ashu Ghildiyal. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.oneLight,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: [
        'bash',
        'yaml',
        'json',
        'docker',
        'nginx',
        'go',
        'python',
        'typescript',
      ],
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
