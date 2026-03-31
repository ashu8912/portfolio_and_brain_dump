import styles from './styles.module.css';

export default function HomepageAbout(): JSX.Element {
  return (
    <section className={styles.about}>
      <div className="container">
        <div className={styles.inner}>
          <h2 className={styles.heading}>About</h2>
          <p className={styles.text}>
            I'm a cloud engineer who spends most of his time working with
            Kubernetes, infrastructure-as-code, and CI/CD pipelines. I created
            this space as a personal brain dump — a place to organize my
            thoughts, document what I learn, and share it with anyone who finds
            it useful.
          </p>
          <p className={styles.text}>
            When I'm not wrangling YAML files, I'm building side projects,
            exploring new tools, or writing about concepts that tripped me up so
            others don't have to go through the same pain.
          </p>
        </div>
      </div>
    </section>
  );
}
