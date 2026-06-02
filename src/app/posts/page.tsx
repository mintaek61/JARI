import { getAllPosts } from '@/lib/posts';
import { PostsList } from '@/components/posts/PostsList';

export const metadata = {
  title: 'Posts | ohmintaek',
  description: '개발 관련 글과 경험을 공유합니다.',
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Posts</h1>
      </header>
      <PostsList posts={posts} />
    </div>
  );
}
