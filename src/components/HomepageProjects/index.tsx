import styles from './styles.module.css';

type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
};

const projects: Project[] = [
  {
    title: 'Brain Dump',
    description:
      'This very site — a Docusaurus-powered portfolio and knowledge base for everything cloud native.',
    tags: ['Docusaurus', 'TypeScript', 'CI/CD'],
    href: 'https://github.com/ashughildiyal/ashu-brain-dump',
  },
  {
    title: 'Kubernetes Notes',
    description:
      'Structured deep-dives into K8s architecture, networking, storage, security, and workloads.',
    tags: ['Kubernetes', 'Documentation'],
    href: '/blogs/kubernetes/intro',
  },
];

export default function HomepageProjects(): JSX.Element {
  return (
    <section className={styles.projects}>
      <div className="container">
        <h2 className={styles.heading}>Projects</h2>
        <div className={styles.grid}>
          {projects.map((p) => (
            <a
              key={p.title}
              className={styles.card}
              href={p.href}
              target={p.href?.startsWith('http') ? '_blank' : undefined}
              rel={p.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardDesc}>{p.description}</p>
              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
