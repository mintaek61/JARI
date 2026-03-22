import { Layout } from '@/components/Layout';
import Link from 'next/link';
import { placeholderPosts } from '@/types/post';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

// TODO: 블로그 API 연동 시 동적 데이터 페칭으로 교체
export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = placeholderPosts.find((p) => p.slug === slug);

  return (
    <Layout activeSection="posts">
      <div>
          <Link
            href="/posts"
            className="inline-block text-sm text-gray-600 hover:text-gray-900 mb-8"
          >
            ← 목록으로
          </Link>

          <article className="prose prose-gray max-w-none">
            <h1 className="text-2xl font-bold mb-4">
              {post?.frontmatter.title ?? `포스트 (slug: ${slug})`}
            </h1>
            {post && (
              <p className="text-gray-500 text-sm mb-6">
                {post.frontmatter.date} • {post.categories.join(', ')}
              </p>
            )}
            <p className="text-gray-600 mb-6">
              {post?.excerpt ?? '블로그 API 연동 시 상세 포스트 내용이 여기에 표시됩니다.'}
            </p>
            <div className="border rounded-lg p-8 bg-gray-50 text-center text-gray-500">
              블로그 본문 콘텐츠 영역 placeholder
            </div>
          </article>
      </div>
    </Layout>
  );
}
