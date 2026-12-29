export type Shot = { src: string; w: number; h: number; caption: string };

export type Kind = 'web' | 'mobile' | 'desktop' | 'hardware' | 'game';

export type Project = {
  slug: string;
  kinds: Kind[];
  /** Names match data/skills.ts, so the skills section can link to the project. */
  tech: string[];
  title: string;
  /** One or two sentences for lists. */
  short: string;
  /** Opening paragraph on the project page. */
  summary: string;
  client: string;
  date: string;
  shots: Shot[];
  /** Index into shots, used as the project's picture in lists. */
  cover: number;
  coverFit?: 'contain';
  /** How the shots are arranged on the project page. */
  rows: number[][];
  sections: { heading: string; body: string[] }[];
  link?: { href: string; label: string };
};

const img = '/assets/images/';
const BROOKSIDE = 'Brookside Group of Companies';

export const projects: Project[] = [
  {
    slug: 'fvp',
    kinds: ['web'],
    tech: ['TALL Stack', 'Laravel', 'PHP', 'Tailwind CSS', 'MySQL', 'Docker', 'Chart.js'],
    title: 'Farm Visit Portal (FVP)',
    short: 'A farm visit slip system that lets security manage users, locations, and visit slips in one place.',
    summary:
      'A farm visit slip management system developed for security that includes the management of users, locations, and farm visit slips. The system reduced manual processing time and improved security tracking across 5+ farm locations.',
    client: BROOKSIDE,
    date: 'Feb 2026',
    shots: [
      { src: `${img}fvp/Dashboard.png`, w: 1912, h: 910, caption: 'Admin dashboard' },
      { src: `${img}fvp/Guard.png`, w: 1907, h: 922, caption: 'Today’s permits, as a guard sees them' },
      { src: `${img}fvp/Landing.png`, w: 1907, h: 907, caption: 'Choosing a farm location' },
      { src: `${img}fvp/Permits.png`, w: 1920, h: 910, caption: 'Permit list' },
    ],
    cover: 0,
    rows: [[0], [1, 3], [2]],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Managing farm visit slips manually using paper-based records was inefficient, costly, and prone to errors. Security personnel struggled with tracking visitors, maintaining records, and ensuring proper authorization for farm access.',
        ],
      },
      {
        heading: 'The solution',
        body: [
          'A system where authorized users create visit slips, and security personnel can see who is coming to each farm on which day. Security protocols are followed with less hassle.',
        ],
      },
    ],
  },
  {
    slug: 'intellifire',
    kinds: ['hardware', 'web', 'mobile'],
    tech: ['TALL Stack', 'Laravel', 'PHP', 'Tailwind CSS', 'Firebase', 'Arduino', 'RESTful APIs'],
    title: 'IntelliFire',
    short: 'An automatic fire alarm that detects gas and fire with Arduino sensors and reports to a web app and an Android app.',
    summary:
      'An IoT-based fire detection system using Arduino and Firebase for real-time monitoring and alerts. The system achieved 95% detection accuracy in testing, with alerts within 2 seconds of hazard detection.',
    client: 'Freelance commission',
    date: 'Feb 2026',
    shots: [
      { src: `${img}intellifire/Landing.png`, w: 1896, h: 906, caption: 'Latest alerts and fire exit maps' },
      { src: `${img}intellifire/Home.png`, w: 1897, h: 918, caption: 'Notification log' },
      { src: `${img}intellifire/Rooms.png`, w: 1902, h: 915, caption: 'Temperature and gas readings by room' },
      { src: `${img}intellifire/Miniature.jpg`, w: 834, h: 626, caption: 'Miniature building' },
    ],
    cover: 3,
    rows: [[0], [3, 2], [1]],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Traditional fire alarm systems are expensive and lack real-time monitoring capabilities. Many environments, especially in developing regions, need affordable fire detection solutions.',
        ],
      },
      {
        heading: 'The solution',
        body: [
          'Arduino sensors detect gas and fire. A web application and MIT Android app show the readings in real time and send instant alerts.',
        ],
      },
    ],
  },
  {
    slug: 'intellihatch',
    kinds: ['web'],
    tech: ['TALL Stack', 'Laravel', 'PHP', 'Tailwind CSS', 'MySQL', 'Redis', 'Docker', 'Chart.js', 'OpenRouter', 'RESTful APIs'],
    title: 'IntelliHatch',
    short: 'A hatchery system that collects checklist forms and uses AI to analyze and report on what was submitted.',
    summary:
      'An intelligent hatchery management system that analyzes form submissions to identify patterns and optimize hatching processes. It uses artificial intelligence (AI) to provide insights and recommendations for different hatchery operations, reducing the time needed to read and analyze data manually by about 95%.',
    client: BROOKSIDE,
    date: 'Jan 2026 – Feb 2026',
    shots: [
      { src: `${img}intellihatch/Dashboard.png`, w: 1912, h: 923, caption: 'Admin dashboard' },
      { src: `${img}intellihatch/Form.png`, w: 1900, h: 920, caption: 'Incubator routine checklist' },
      { src: `${img}intellihatch/Landing.png`, w: 1901, h: 918, caption: 'Choosing a form' },
      { src: `${img}intellihatch/Telegram.png`, w: 855, h: 998, caption: 'Submissions posted to Telegram' },
    ],
    cover: 0,
    rows: [[0], [1, 3], [2]],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Hatchery operations generate hundreds to thousands of forms in a day, which was difficult to analyze manually. The submissions needed analysis that could identify patterns without anyone skimming through all the data.',
        ],
      },
      {
        heading: 'The solution',
        body: [
          'An AI-powered system that processes form submissions, analyzes the hatchery data, generates reports, and provides insights the hatchery can act on.',
        ],
      },
    ],
  },
  {
    slug: 'ddss',
    kinds: ['web'],
    tech: ['TALL Stack', 'Laravel', 'PHP', 'Tailwind CSS', 'MySQL', 'Redis', 'Docker'],
    title: 'Digital Disinfection Slip System (DDSS)',
    short: 'Tracks truck disinfection at farm facilities. Guards follow trips on a phone, and admins manage trucks, locations, and reports.',
    summary:
      'A digital disinfection slip system for tracking truck disinfection at agricultural facilities. The system digitized 100% of disinfection tracking processes, eliminating paper waste and improving audit compliance.',
    client: BROOKSIDE,
    date: 'Dec 2025 – Jan 2026',
    shots: [
      { src: `${img}ddss/Landing.png`, w: 1897, h: 915, caption: 'Choosing a location' },
      { src: `${img}ddss/Admin.png`, w: 1901, h: 922, caption: 'Admin dashboard' },
      { src: `${img}ddss/Guard.png`, w: 1898, h: 916, caption: 'Incoming trips on a computer' },
      { src: `${img}ddss/Mobile.png`, w: 375, h: 807, caption: 'Incoming trips on a phone' },
    ],
    cover: 1,
    rows: [[1], [2, 3], [0]],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Manual disinfection tracking through paper-based records was inefficient, costly, and prone to errors. Security guards found it difficult to track trucks, locations, and disinfection permits effectively.',
        ],
      },
      {
        heading: 'The solution',
        body: [
          'A system that digitizes and manages the data behind disinfection permits. Features include dynamic settings, backups, and real-time tracking, without compromising security.',
        ],
      },
    ],
  },
  {
    slug: 'freshenup-pos',
    kinds: ['desktop', 'mobile'],
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'SQLite', 'Capacitor', 'Electron'],
    title: 'FreshenUp POS',
    short: 'An offline point-of-sale app for Windows and Android that takes orders, works out the change, and reports sales.',
    summary:
      'A point-of-sale system that runs on Windows and Android from one codebase and works fully offline. It covers dine-in and take-out orders, the menu, payments, and sales reports.',
    client: 'Freelance project',
    date: 'Jul 2026',
    shots: [
      { src: `${img}freshenup-pos/Order.png`, w: 1920, h: 920, caption: 'Taking an order, with sample items' },
      { src: `${img}freshenup-pos/Reports.png`, w: 1920, h: 920, caption: 'Sales report, with sample data' },
      { src: `${img}freshenup-pos/Menu.png`, w: 1920, h: 920, caption: 'Menu management, with sample items' },
      { src: `${img}freshenup-pos/Mobile.png`, w: 1000, h: 2164, caption: 'Taking an order on a phone-sized screen, with sample items' },
    ],
    cover: 0,
    rows: [[0], [1, 3], [2]],
    sections: [
      {
        heading: 'The problem',
        body: [
          'A food counter has to take orders, work out change, and keep track of sales, even without an internet connection. It may also need to run on a Windows computer or an Android device.',
        ],
      },
      {
        heading: 'The solution',
        body: [
          'An offline app where staff pick items from the menu, mark the order as dine-in or take-out, and see the change at checkout. Reports show orders, revenue, and receipts for a day, week, month, year, or chosen dates.',
          'One React and TypeScript codebase is packaged with Electron for Windows and Capacitor for Android. Data stays on the device in SQLite, and a backup made on one platform can be restored on the other.',
        ],
      },
    ],
  },
  {
    slug: 'doctask',
    kinds: ['web'],
    tech: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Convex', 'Clerk', 'Liveblocks', 'Tiptap', 'Electron'],
    title: 'DocTask',
    short: 'My capstone: a progressive web app where student teams write documents, track tasks, and get adviser feedback together.',
    summary:
      'A collaborative documentation and project management platform for admins, advisers, and students taking part in capstone projects. The application supported 50+ student teams with real-time collaboration, reducing project documentation time by 40%.',
    client: 'Personal project',
    date: 'Dec 2024 – Nov 2025',
    shots: [
      { src: `${img}doctask/Student.png`, w: 512, h: 288, caption: 'Student home with document progress' },
      { src: `${img}doctask/Login.png`, w: 512, h: 288, caption: 'Login' },
      { src: `${img}doctask/Tasks.png`, w: 512, h: 288, caption: 'Task assignment' },
      { src: `${img}doctask/Word.png`, w: 512, h: 288, caption: 'Document editor' },
    ],
    cover: 1,
    rows: [[0, 2], [3, 1]],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Student teams struggle with collaborative documentation and project management during capstone projects. Existing tools are either too complex or lack features specific to academic project requirements.',
          'Students scramble through different tabs and applications, while advisers struggle to check papers and give feedback on time.',
        ],
      },
      {
        heading: 'The solution',
        body: [
          'A progressive web application that runs in any modern browser and on Windows, Linux, and Mac desktops, built with TypeScript, Tailwind, React, and Next.js.',
          'Students work together on documents, track progress, and manage tasks in one place. Advisers give feedback and follow student progress in real time.',
        ],
      },
    ],
  },
  {
    slug: 'whispr',
    kinds: ['mobile'],
    tech: ['Flutter', 'Dart', 'Firebase'],
    title: 'Whispr',
    short: 'An Android messaging app built with Flutter and Firebase.',
    summary:
      'An Android application developed as a messaging app using Flutter and Firebase. Messages sync in real time.',
    client: 'Personal project',
    date: 'Oct 2024 – Nov 2024',
    shots: [
      { src: `${img}whispr/Logo.png`, w: 512, h: 512, caption: 'Logo' },
      { src: `${img}whispr/Login.jpg`, w: 230, h: 512, caption: 'Sign in' },
      { src: `${img}whispr/Message.jpg`, w: 230, h: 512, caption: 'Light chat' },
      { src: `${img}whispr/Message_Dark.jpg`, w: 230, h: 512, caption: 'Dark chat' },
    ],
    cover: 0,
    coverFit: 'contain',
    rows: [[0, 1, 2, 3]],
    sections: [
      {
        heading: 'The goal',
        body: ['To create a project that would allow me to learn and practice Flutter development and a NoSQL environment.'],
      },
      {
        heading: 'The result',
        body: [
          'A clean, modern Android messaging app. It provides real-time messaging with a minimalist interface focused on the core messaging experience.',
        ],
      },
    ],
  },
  {
    slug: 'last-slice',
    kinds: ['game'],
    tech: ['Unity', 'C#'],
    title: 'Last Slice',
    short: 'A silly choose-your-own-adventure game in Unity, where every decision leads to a wildly different outcome.',
    summary:
      'A comedic narrative-driven game built with Unity and C# that features branching storylines and player choice mechanics. Plot your way through unpredictable scenarios, outrageous consequences, and bizarre cutscenes, all driven by your choices.',
    client: 'Personal project',
    date: 'Mar 2025 – Apr 2025',
    shots: [1, 2, 3, 4].map((n) => ({
      src: `${img}last-slice/Preview${n}.png`,
      w: 794,
      h: 446,
      caption: `Scene ${n}`,
    })),
    cover: 1,
    rows: [[0, 1], [2, 3]],
    sections: [
      {
        heading: 'The story',
        body: [
          'One party. One pizza. One slice left.',
          'What starts as a casual hangout turns into a full-blown mission. You are the mastermind behind an absurd, over-the-top heist to secure the last slice of pizza.',
        ],
      },
    ],
    link: { href: 'https://kouhaii.itch.io/last-slice', label: 'Open on itch.io' },
  },
];

export function getProject(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
