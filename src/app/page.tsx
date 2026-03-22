import Link from 'next/link';
import { Layout } from '@/components/Layout';
import { MainBanner } from '@/components/MainBanner';
import { PostCard } from '@/components/PostCard';
import { siteMetadata } from '@/constants/site-metadata';
import { placeholderPosts } from '@/types/post';

export default function Home() {
  const { featured } = siteMetadata;

  const featuredPosts = featured
    .map(({ category }) => {
      const cat = category.replace('featured-', '');
      return placeholderPosts.find((p) =>
        p.frontmatter.categories.includes(category) || p.categories.includes(cat)
      );
    })
    .filter(Boolean) as typeof placeholderPosts;

  const recentPosts = placeholderPosts.slice(0, 3);

  return (
    <Layout activeSection="home">
      <MainBanner />

      <div className="pt-12 border-t">
          {featuredPosts.length > 0 && (
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </section>
          )}

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">최근 포스트</h2>
              <Link
                href="/posts"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                전체 보기 →
              </Link>
            </div>
            <div className="space-y-4">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
      </div>
    </Layout>
  );
}
