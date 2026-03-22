import { Layout } from '@/components/Layout';
import { MainBanner } from '@/components/MainBanner';
import { ProjectCard } from '@/components/ProjectCard';
import { siteMetadata } from '@/constants/site-metadata';

export default function ProjectsPage() {
  const { playground } = siteMetadata;

  return (
    <Layout activeSection="projects">
      <MainBanner />
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Projects</h2>
          <p className="text-gray-600 mb-8">
            노션 API 연동 시 동적으로 불러올 예정입니다.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {playground.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
      </div>
    </Layout>
  );
}
