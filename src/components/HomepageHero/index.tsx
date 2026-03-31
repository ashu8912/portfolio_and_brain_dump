import styles from './styles.module.css';

export default function HomepageHero() {
  return (
    <header className={styles.hero}>
      <div className="container">
        <div className={styles.heroInner}>
          <p className={styles.greeting}>Hey, I'm</p>
          <h1 className={styles.title}>Ashu Ghildiyal</h1>
          <p className={styles.subtitle}>
            Engineer. Builder. Cloud Native.
          </p>
          <p className={styles.description}>
            I build things with containers, orchestrate them with Kubernetes,
            and write about what I learn along the way. This is my brain dump.
          </p>
          <div className={styles.buttons}>
            <a className={styles.btnPrimary} href="/blogs">
              Read the Blog
            </a>
            <a className={styles.btnSecondary} href="/contact">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
