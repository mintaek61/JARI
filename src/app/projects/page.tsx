import { getAllProjects } from '@/lib/projects';
import { ProjectsList } from '@/components/projects/ProjectsList';

export const metadata = {
  title: 'Projects | ohmintaek',
  description: '개인 프로젝트와 사이드 프로젝트를 소개합니다.',
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="space-y-12">
      <section className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
      </section>

      <ProjectsList projects={projects} />
    </div>
  );
}
