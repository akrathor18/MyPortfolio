import Hero from '../components/Hero';
import Experience from '../components/Experience';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import GitHubActivity from '../components/GitHubActivity';
import { readActivitySnapshot } from '../lib/github-activity';

// JSON-LD structured data — helps Google understand who you are
// and can trigger a Knowledge Panel in search results
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ashish Kumar',
  url: 'https://ashish-codes.web.app',
  image: 'https://ashish-codes.web.app/og-image.png',
  jobTitle: 'Full-Stack Developer',
  description:
    'Full-stack developer from Chandigarh building web applications with React, Next.js, Node.js, MongoDB, and PostgreSQL.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Chandigarh',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://github.com/akrathor18',
    'https://www.linkedin.com/in/ashishkumartech',
    'https://x.com/iam_ashish_dev',
  ],
  knowsAbout: [
    'React',
    'Next.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'PostgreSQL',
    'Socket.IO',
    'Full Stack Development',
    'REST APIs',
    'JavaScript',
    'TypeScript',
  ],
};

export default async function Home() {
  const activity = await readActivitySnapshot('public/data/github-activity.json');
  return (
    <>
      {/* Inject JSON-LD into the page <head> */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="main-content" tabIndex={-1} className="bg-background text-foreground">
        <Hero />
        <Projects />
        <Experience />
        <section id="skills" tabIndex={-1} aria-labelledby="skills-heading">
          <Skills />
        </section>
        <GitHubActivity snapshot={activity?.snapshot ?? null} />
        <About />
        {/* <section id="journey">
          <Journey />
        </section> */}
        <Contact />
      </main>
    </>
  );
}
