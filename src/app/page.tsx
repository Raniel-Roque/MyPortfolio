import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type CSSProperties } from 'react';
import Certificates from './components/Certificates';
import CopyEmail from './components/CopyEmail';
import GlassCard from './components/GlassCard';
import PixelEdge from './components/PixelEdge';
import PixelStage from './components/PixelStage';
import ProjectIndex from './components/ProjectIndex';
import Showcase from './components/Showcase';
import SkillExplorer from './components/SkillExplorer';
import Typed from './components/Typed';
import { getProject } from './data/projects';
import { EMAIL, RESUME } from './data/site';

const showcase = [
  {
    project: getProject('fvp'),
    name: 'FVP',
    result: 'Improved security tracking across 5+ farm locations.',
    screens: [
      { shot: 0, label: 'Dashboard' },
      { shot: 1, label: 'Guard view' },
      { shot: 3, label: 'Permits' },
    ],
  },
  {
    project: getProject('ddss'),
    name: 'DDSS',
    result: 'Digitized 100% of disinfection tracking.',
    screens: [
      { shot: 1, label: 'Dashboard' },
      { shot: 2, label: 'Incoming trips' },
      { shot: 3, label: 'On a phone' },
      { shot: 0, label: 'Locations' },
    ],
  },
  {
    project: getProject('intellihatch'),
    name: 'IntelliHatch',
    result: 'Cut manual data analysis time by about 95%.',
    screens: [
      { shot: 0, label: 'Dashboard' },
      { shot: 1, label: 'Checklist form' },
      { shot: 3, label: 'Telegram' },
    ],
  },
];

/** The opening starts with DDSS, which has the fullest screens. */
const opening = [showcase[1], showcase[0], showcase[2]].map(({ project, name, result, screens }) => ({
  project,
  name,
  result,
  shot: screens[0].shot,
}));

const experience =
  'I developed and deployed three web applications for farm visits, disinfection tracking, and AI-powered hatchery analysis. DDSS digitized 100% of disinfection tracking. IntelliHatch cut manual data analysis time by about 95%.'.split(' ');

const others = ['intellifire', 'last-slice', 'doctask', 'whispr'].map(getProject);

export default function Home() {
  return (
    <>
      <PixelStage
        apps={opening}
        title={<Typed as="h1" className="type-hero" text="Hi, I’m Raniel Roque" />}
      >
        <p className="max-w-[42ch] text-lg leading-relaxed text-mute">
          I’m an IT and full-stack developer in Tarlac, Philippines. I built and deployed three web apps for Brookside Group of Companies with Laravel, and I also work with React and Next.js.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#projects" className="button button-main">
            View projects
          </Link>
          <a href={RESUME} download className="button button-quiet">
            Download resume
          </a>
        </div>
      </PixelStage>

      <div id="projects">
        <section className="wrap pt-20 md:pt-28">
          <Typed className="type-section mb-12 max-w-[24ch] lg:mb-16" text="Three apps deployed at Brookside Group of Companies" />
          <Showcase items={showcase} />
        </section>

        <section className="wrap pt-28 md:pt-36">
          <Typed className="type-section mb-10 md:mb-14" text="Other projects" />
          <ProjectIndex projects={others} />
        </section>
      </div>

      <section id="experience" className="wrap pt-28 md:pt-44">
        <GlassCard className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[4fr_8fr] lg:gap-14 lg:p-14">
          <div>
            <Typed className="type-section" text="Work experience" />
            <p className="mt-6 text-lg font-semibold">Brookside Group of Companies</p>
            <p className="mt-1 text-mute">IT / Web Developer, internship (OJT)</p>
            <p className="text-mute">Nov 2025 – Feb 2026</p>
          </div>
          <div>
            <p className="lit text-2xl font-medium leading-snug tracking-[-0.012em] md:text-[1.875rem]">
              {experience.map((word, i) => (
                <Fragment key={i}>
                  <span className="whitespace-nowrap" style={{ '--w': i / experience.length } as CSSProperties}>
                    {word}
                  </span>{' '}
                </Fragment>
              ))}
            </p>
            <p className="mt-8 max-w-[62ch] text-lg leading-relaxed text-mute">
              I built them with the TALL Stack (Tailwind CSS, Alpine.js, Laravel, and Livewire). My work covered the frontend interfaces, server-side logic, and database-backed features for guards, users, and permits across 5+ farm locations.
            </p>
          </div>
        </GlassCard>
      </section>

      <section id="skills" className="wrap pt-28 md:pt-44">
        <Typed className="type-section" text="Technical skills" />
        <p className="mt-4 text-lg text-mute">Choose an underlined skill to see where I used it.</p>
        <SkillExplorer />
      </section>

      <section className="wrap grid gap-10 pt-28 md:grid-cols-[4fr_8fr] md:items-end md:gap-14 md:pt-44">
        <div className="shot relative aspect-[4/5] w-full max-w-sm">
          {/* Zoomed so the crop sits inside the studio's printed border. */}
          <Image
            src="/assets/images/MyPhoto.jpg"
            alt="Raniel Roque in a barong and graduation sash"
            fill
            sizes="(min-width: 768px) 520px, 480px"
            className="origin-[50%_19%] scale-[1.34] object-cover object-top"
          />
        </div>
        <div>
          <Typed className="type-section max-w-[20ch]" text="Cum Laude and Programmer of the Year" />
          <h3 className="mt-10 type-label">Bachelor of Science in Information Technology</h3>
          <p className="mt-2 text-mute">Dominican College of Tarlac, Inc., 2026</p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">
            Best in Programming, Networking, Web Design and Development, and Internship.
          </p>
          <h3 className="mt-10 border-t border-line pt-8 type-label">Accountancy, Business, and Management (ABM)</h3>
          <p className="mt-2 text-mute">Sto. Niño Academy, 2022</p>
          <p className="mt-4 text-lg leading-relaxed">High Honor Student.</p>
        </div>
      </section>

      <section className="wrap pt-28 md:pt-44">
        <Typed className="type-section mb-10" text="Certificates" />
        <Certificates />
      </section>

      <div className="pt-20 md:pt-32">
        <PixelEdge />
      </div>
      <section id="contact" className="on-crimson">
        <div className="wrap pb-16 pt-10 md:pb-24 md:pt-14 lg:grid lg:grid-cols-[8fr_4fr] lg:items-end lg:gap-14">
          <div>
            <Typed className="type-hero" text="Contact me" />
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">
              Hiring a developer, or need something built? Send me an email.
            </p>
            <a
              id="email"
              href={`mailto:${EMAIL}`}
              className="mt-4 inline-block max-w-full break-words py-2.5 text-[clamp(1.05rem,4.6vw,2rem)] font-medium underline decoration-2 underline-offset-8 hover:decoration-4"
            >
              {EMAIL}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <CopyEmail email={EMAIL} addressId="email" />
              <a href={RESUME} download className="button button-solid">
                Download resume
              </a>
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
