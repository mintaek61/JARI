import Link from 'next/link';
import type { Post } from '@/types/post';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
    >
      <div className="w-24 h-24 shrink-0 bg-gradient-to-br from-indigo-100 to-purple-100 rounded flex items-center justify-center text-3xl">
        {post.frontmatter.emoji || '📝'}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-lg text-gray-900 mb-1">{post.frontmatter.title}</h3>
        <p className="text-gray-600 text-sm line-clamp-2 mb-2">{post.excerpt}</p>
        <div className="flex flex-wrap gap-2">
          <span className="text-gray-400 text-xs">{post.frontmatter.date}</span>
          {post.categories.map((cat) => (
            <span
              key={cat}
              className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
