import styles from './styles.module.css';

type Skill = {
  category: string;
  items: string[];
};

const skills: Skill[] = [
  {
    category: 'Containers & Orchestration',
    items: ['Kubernetes', 'Docker', 'Helm', 'Kustomize'],
  },
  {
    category: 'Cloud & Infrastructure',
    items: ['AWS', 'Terraform', 'Ansible', 'Linux'],
  },
  {
    category: 'CI/CD & DevOps',
    items: ['GitHub Actions', 'Jenkins', 'ArgoCD', 'GitOps'],
  },
  {
    category: 'Languages & Tools',
    items: ['Go', 'Python', 'Bash', 'TypeScript'],
  },
];

export default function HomepageSkills(): JSX.Element {
  return (
    <section className={styles.skills}>
      <div className="container">
        <h2 className={styles.heading}>Skills & Tools</h2>
        <div className={styles.grid}>
          {skills.map((skill) => (
            <div key={skill.category} className={styles.card}>
              <h3 className={styles.cardTitle}>{skill.category}</h3>
              <div className={styles.tags}>
                {skill.items.map((item) => (
                  <span key={item} className={styles.tag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
