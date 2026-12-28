import type { Metadata } from 'next';
import Link from 'next/link';
import Gallery from '../../components/Gallery';
import { getProject, projects } from '../../data/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return { title: project.title, description: project.short };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="wrap pb-20 pt-10 md:pt-16">
      <Link href="/#projects" className="inline-flex min-h-11 items-center font-medium text-mute transition-colors hover:text-ink">
        All projects
      </Link>
      <header className="enter mt-4 grid gap-6 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1 className="text-4xl leading-[1.08] md:text-6xl">{project.title}</h1>
          <p className="mt-5 text-mute">
            {project.client}, {project.date}
          </p>
          <p className="mt-1 text-mute">Built with {project.tech.join(', ')}</p>
        </div>
        <div className="lg:pt-2">
          <p className="max-w-[60ch] text-lg leading-relaxed">{project.summary}</p>
          {project.link && (
            <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="button button-main mt-7">
              {project.link.label}
            </a>
          )}
        </div>
      </header>

      <div className="mt-12 md:mt-16">
        <Gallery shots={project.shots} rows={project.rows} />
      </div>

      <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-2 lg:gap-14">
        {project.sections.map((section) => (
          <section key={section.heading} data-reveal>
            <h2 className="text-2xl md:text-3xl">{section.heading}</h2>
            {section.body.map((text) => (
              <p key={text} className="mt-4 max-w-[60ch] text-lg leading-relaxed text-mute">
                {text}
              </p>
            ))}
          </section>
        ))}
      </div>

      <nav aria-label="Next project" className="mt-20 border-t border-line pt-10 md:mt-28">
        <p className="text-mute">Next project</p>
        <Link href={`/projects/${next.slug}`} className="mt-1 inline-block py-1 text-3xl font-semibold transition-colors hover:text-accent md:text-4xl">
          {next.title}
        </Link>
      </nav>
    </article>
  );
}
