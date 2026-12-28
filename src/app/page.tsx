import Link from 'next/link';
import type { CSSProperties } from 'react';
import Certificates from './components/Certificates';
import CopyEmail from './components/CopyEmail';
import Deck from './components/Deck';
import ProjectIndex from './components/ProjectIndex';
import Showcase from './components/Showcase';
import SkillExplorer from './components/SkillExplorer';
import { getProject } from './data/projects';

const EMAIL = 'raniel.christian.roque@gmail.com';

const showcase = [
  {
    project: getProject('fvp'),
    screens: [
      { shot: 0, label: 'Dashboard' },
      { shot: 1, label: 'Guard view' },
      { shot: 3, label: 'Permits' },
      { shot: 2, label: 'Locations' },
    ],
  },
  {
    project: getProject('ddss'),
    screens: [
      { shot: 1, label: 'Dashboard' },
      { shot: 2, label: 'Incoming trips' },
      { shot: 3, label: 'On a phone' },
      { shot: 0, label: 'Locations' },
    ],
  },
  {
    project: getProject('intellihatch'),
    screens: [
      { shot: 0, label: 'Dashboard' },
      { shot: 1, label: 'Checklist form' },
      { shot: 3, label: 'Telegram' },
      { shot: 2, label: 'All forms' },
    ],
  },
];

const experience =
  'I developed and deployed three TALL Stack web applications for farm visits, disinfection tracking and AI-powered hatchery analysis. They digitized 100% of the tracking processes and cut manual data analysis time by 95%.'.split(' ');

const others = ['intellifire', 'last-slice', 'doctask', 'whispr'].map(getProject);

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-14 pb-16 pt-6 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[7fr_5fr] lg:gap-10 lg:pb-14 lg:pt-4">
        <div>
          <h1 className="enter text-[2.9rem] leading-[1.02] sm:text-7xl xl:text-[5.5rem]">
            Hi, I&apos;m <br />
            Raniel Roque
          </h1>
          <p className="enter mt-6 max-w-[42ch] text-lg leading-relaxed text-mute md:text-xl md:leading-relaxed" style={{ animationDelay: '100ms' }}>
            I&apos;m an IT and full-stack developer in Tarlac, Philippines. I build reliable web applications with Laravel, React and Next.js.
          </p>
          <div className="enter mt-8 flex flex-wrap gap-3" style={{ animationDelay: '200ms' }}>
            <Link href="/work" className="button button-main">
              View projects
            </Link>
            <a href="/assets/Raniel_Roque_Resume_2026.pdf" download className="button button-quiet">
              Download resume
            </a>
          </div>
        </div>
        <div className="enter" style={{ animationDelay: '120ms' }}>
          <Deck />
        </div>
      </section>

      <div id="projects">
        <section className="wrap pt-20 md:pt-28">
          <h2 className="section-title mb-12 max-w-[24ch] lg:mb-16">Three apps deployed at Brookside Group of Companies</h2>
          <Showcase items={showcase} />
        </section>

        <section className="wrap pt-28 md:pt-36">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 md:mb-14">
            <h2 className="section-title">Other projects</h2>
            <Link href="/work" className="text-link inline-flex min-h-11 items-center">
              See all projects
            </Link>
          </div>
          <ProjectIndex projects={others} />
        </section>
      </div>

      <section id="experience" className="wrap pt-28 md:pt-44">
        <div className="card grid gap-10 p-6 sm:p-10 lg:grid-cols-[4fr_8fr] lg:gap-14 lg:p-14">
          <div>
            <h2 className="text-3xl leading-tight md:text-4xl">Work experience</h2>
            <p className="mt-6 text-lg font-semibold">Brookside Group of Companies</p>
            <p className="mt-1 text-mute">IT / Web Developer (OJT)</p>
            <p className="text-mute">Nov 2025 — Feb 2026</p>
          </div>
          <div>
            <p className="lit text-2xl font-medium leading-snug md:text-[2rem]">
              {experience.map((word, i) => (
                <span key={i} style={{ '--w': i / experience.length } as CSSProperties}>
                  {word}{' '}
                </span>
              ))}
            </p>
            <p className="mt-8 max-w-[62ch] text-lg leading-relaxed text-mute">
              My work covered the frontend interfaces, server-side logic and database-backed features for guards, users and permits across 5+ farm locations.
            </p>
          </div>
        </div>
      </section>

      <section id="skills" className="wrap pt-28 md:pt-44">
        <h2 className="section-title">Technical skills</h2>
        <p className="mt-4 text-lg text-mute">Choose an underlined skill to see where I used it.</p>
        <SkillExplorer />
      </section>

      <section className="wrap pt-28 md:pt-44">
        <h2 className="section-title max-w-[20ch]">Cum Laude and Programmer of the Year</h2>
        <div data-reveal className="mt-10 grid gap-10 md:grid-cols-[7fr_5fr] md:gap-14">
          <div>
            <h3 className="text-xl md:text-2xl">Bachelor of Science in Information Technology</h3>
            <p className="mt-2 text-mute">Dominican College of Tarlac, Inc., 2026</p>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">
              Best in Programming, Networking, Web Design and Development, and Internship.
            </p>
          </div>
          <div>
            <h3 className="text-xl md:text-2xl">Accountancy, Business, and Management (ABM)</h3>
            <p className="mt-2 text-mute">Sto. Niño Academy, 2022</p>
            <p className="mt-4 text-lg leading-relaxed">High Honor Student.</p>
          </div>
        </div>
      </section>

      <section className="wrap pt-28 md:pt-44">
        <h2 className="section-title mb-10">Certificates</h2>
        <Certificates />
      </section>

      <section id="contact" className="wrap pt-28 md:pt-44">
        <div className="on-dawn rounded-3xl p-6 sm:p-10 lg:grid lg:grid-cols-[8fr_4fr] lg:items-end lg:gap-14 lg:p-14">
          <div>
            <h2 className="text-4xl md:text-6xl">Contact me</h2>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-6 inline-block max-w-full break-words py-2 text-[clamp(1.05rem,4.6vw,2rem)] font-medium underline decoration-2 underline-offset-8 hover:decoration-4"
            >
              {EMAIL}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <CopyEmail email={EMAIL} />
              <a href="https://www.linkedin.com/in/raniel-christian-roque-1179523ba/" target="_blank" rel="noreferrer" className="button button-solid">
                LinkedIn
              </a>
              <a href="https://github.com/Raniel-Roque" target="_blank" rel="noreferrer" className="button button-solid">
                GitHub
              </a>
            </div>
          </div>
          <p className="mt-8 text-lg lg:mt-0 lg:text-right">
            <a href="tel:+639983790133" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              (+63) 998-379-0133
            </a>
            <br />
            Tarlac, Philippines
          </p>
        </div>
      </section>
    </>
  );
}
