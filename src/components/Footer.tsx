import Link from 'next/link';
import { siteMetadata } from '@/constants/site-metadata';

export function Footer() {
  const { author } = siteMetadata;
  const githubUrl = author.social.github || 'https://github.com';

  return (
    <footer className="flex justify-center items-center w-full h-[62px] max-md:h-10 max-md:text-[13px] bg-[#F7F8FA] mt-auto">
      <p className="text-center w-full max-w-[720px] text-[#0F1010]">
        © Powered by{' '}
        <Link
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-[#0F1010] hover:opacity-80"
        >
          {author.nickname}
        </Link>
      </p>
    </footer>
  );
}
