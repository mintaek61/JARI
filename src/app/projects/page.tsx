import { ExternalLink } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Task Management App",
    description: "드래그 앤 드롭으로 작업을 관리할 수 있는 칸반 보드 스타일의 프로젝트 관리 애플리케이션입니다.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    id: 2,
    title: "E-commerce Platform",
    description: "결제 시스템과 상품 관리 기능을 갖춘 풀스택 이커머스 플랫폼입니다. Stripe 결제 연동을 포함합니다.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    id: 3,
    title: "Real-time Chat Application",
    description: "WebSocket을 활용한 실시간 채팅 애플리케이션입니다. 1:1 채팅과 그룹 채팅을 지원합니다.",
    tags: ["React", "Socket.io", "Express", "PostgreSQL"],
    github: "https://github.com",
  },
  {
    id: 4,
    title: "Weather Dashboard",
    description: "OpenWeather API를 활용한 날씨 대시보드입니다. 위치 기반 날씨 정보와 주간 예보를 제공합니다.",
    tags: ["Vue.js", "TypeScript", "Chart.js"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
]

export default function ProjectsPage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
        <p className="text-muted-foreground">
          개인 프로젝트와 사이드 프로젝트들을 소개합니다.
        </p>
      </section>

      {/* Projects Grid */}
      <div className="space-y-8">
        {projects.map((project) => (
          <article 
            key={project.id} 
            className="group space-y-4 pb-8 border-b border-border last:border-0"
          >
            <div className="space-y-2">
              <h2 className="text-lg font-medium text-foreground">
                {project.title}
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex items-center gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>GitHub</span>
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Demo</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
