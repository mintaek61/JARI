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
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Posts</h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Markdown으로 작성한 글 목록입니다.
        </p>
      </header>
      <PostsList posts={posts} />
    </div>
  );
}
