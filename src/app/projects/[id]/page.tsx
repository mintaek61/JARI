import { Layout } from '@/components/Layout';
import Link from 'next/link';
import { siteMetadata } from '@/constants/site-metadata';

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

// TODO: Notion API 연동 시 동적 데이터 페칭으로 교체
export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = siteMetadata.playground.projects.find((p) => p.id === id);

  return (
    <Layout activeSection="projects">
      <div>
          <Link
            href="/projects"
            className="inline-block text-sm text-gray-600 hover:text-gray-900 mb-8"
          >
            ← 목록으로
          </Link>

          <article className="prose prose-gray max-w-none">
            <h1 className="text-2xl font-bold mb-4">
              {project?.title ?? `프로젝트 (id: ${id})`}
            </h1>
            {project && (
              <p className="text-gray-600 mb-6">{project.description}</p>
            )}
            <div className="border rounded-lg p-8 bg-gray-50 text-center text-gray-500">
              Notion API 연동 시 상세 프로젝트 내용이 여기에 표시됩니다.
            </div>
          </article>
      </div>
    </Layout>
  );
}
