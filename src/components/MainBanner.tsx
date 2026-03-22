import Link from 'next/link';
import { siteMetadata } from '@/constants/site-metadata';

export function MainBanner() {
  const { author } = siteMetadata;

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="w-full text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {author.name}
        </h1>
        <p className="text-xl text-gray-600 mb-6">{author.stack.join(' · ')}</p>
        <p className="text-gray-700 max-w-2xl mx-auto mb-8 leading-relaxed">
          {author.bio.intro[0]}
          <br />
          {author.bio.intro[1]}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/about"
            className="px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            소개 보기
          </Link>
          <Link
            href="/projects"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            프로젝트
          </Link>
          <Link
            href="/posts"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            블로그
          </Link>
        </div>
      </div>
    </section>
  );
}
