import type { Metadata } from 'next';
import ProjectList from '../components/ProjectList';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Web, mobile, IoT and game projects by Raniel Roque.',
};

export default function WorkPage() {
  return (
    <div className="wrap pb-20 pt-14 md:pt-20">
      <h1 className="enter text-4xl md:text-6xl">Projects</h1>
      <p className="enter mt-5 max-w-[52ch] text-lg leading-relaxed text-mute" style={{ animationDelay: '80ms' }}>
        Company systems, a freelance commission, my capstone and personal projects.
      </p>
      <ProjectList />
    </div>
  );
}
