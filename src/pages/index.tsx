import type { ReactNode } from 'react';
import Layout from '@theme/Layout';
import HomepageHero from '@site/src/components/HomepageHero';
import HomepageAbout from '@site/src/components/HomepageAbout';
import HomepageSkills from '@site/src/components/HomepageSkills';
import HomepageProjects from '@site/src/components/HomepageProjects';

export default function Home(): ReactNode {
  return (
    <Layout
      title="Ashu Ghildiyal — Engineer & Builder"
      description="Cloud engineer, Kubernetes practitioner, and software builder. Notes, blog posts, and projects."
    >
      <HomepageHero />
      <main>
        <HomepageAbout />
        <HomepageSkills />
        <HomepageProjects />
      </main>
    </Layout>
  );
}
