'use client';

import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { MainBanner } from '@/components/MainBanner';
import { PostCard } from '@/components/PostCard';
import { placeholderPosts } from '@/types/post';

const CATEGORIES = ['All', ...new Set(placeholderPosts.flatMap((p) => p.categories))];

export default function PostsPage() {
  const [currentCategory, setCurrentCategory] = useState('All');

  const filteredPosts =
    currentCategory === 'All'
      ? placeholderPosts
      : placeholderPosts.filter((p) => p.categories.includes(currentCategory));

  return (
    <Layout activeSection="posts">
      <MainBanner />
      <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Blog</h2>
            <span className="text-gray-500 text-sm">
              {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setCurrentCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  currentCategory === category
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          <p className="text-center text-gray-500 mt-8 text-sm">
            블로그 API 연동 시 실제 포스트를 불러올 예정입니다.
          </p>
      </div>
    </Layout>
  );
}
