import { siteMetadata } from '@/constants/site-metadata';

export function Bio() {
  const { author } = siteMetadata;

  return (
    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
      <div className="w-32 h-32 shrink-0 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
        {author.name[0]}
      </div>
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          안녕하세요! {author.nickname}입니다 👋
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {author.bio.intro.map((line, i) => (
            <span key={i}>
              {line}
              {i < author.bio.intro.length - 1 && <br />}
            </span>
          ))}
        </p>
        <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
          {author.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
          {author.social.github && (
            <a
              href={author.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900"
            >
              GitHub
            </a>
          )}
          {author.dropdown.velog && (
            <a
              href={author.dropdown.velog}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900"
            >
              벨로그
            </a>
          )}
          <a href={`mailto:${author.bio.email}`} className="text-gray-600 hover:text-gray-900">
            이메일
          </a>
        </div>
      </div>
    </div>
  );
}
