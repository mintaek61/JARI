"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const categories = ["All", "Dev", "Experience", "React", "TypeScript"]

const posts = [
  {
    id: 1,
    title: "Next.js 15에서 달라진 점들",
    excerpt: "Next.js 15가 출시되면서 많은 변화가 있었습니다. 이번 글에서는 주요 변경사항들을 살펴보고, 실제 프로젝트에 어떻게 적용할 수 있는지 알아보겠습니다...",
    date: "2026.03.15",
    category: "Dev",
  },
  {
    id: 2,
    title: "TypeScript 제네릭 완벽 가이드",
    excerpt: "제네릭은 TypeScript에서 가장 강력한 기능 중 하나입니다. 타입 안정성을 유지하면서도 재사용 가능한 컴포넌트를 만들 수 있게 해주는 제네릭에 대해 깊이 있게 다뤄봅니다...",
    date: "2026.02.28",
    category: "TypeScript",
  },
  {
    id: 3,
    title: "React Server Components 실전 활용법",
    excerpt: "RSC가 정식 출시된 이후 많은 프로젝트에서 도입을 고려하고 있습니다. 실제 프로덕션 환경에서 RSC를 어떻게 활용하면 좋을지 경험을 공유합니다...",
    date: "2026.02.10",
    category: "React",
  },
  {
    id: 4,
    title: "프론트엔드 개발자로서의 첫 1년 회고",
    excerpt: "신입 프론트엔드 개발자로 입사한 지 1년이 지났습니다. 이 기간 동안 배운 것들, 겪었던 어려움들, 그리고 성장한 부분들을 돌아봅니다...",
    date: "2026.01.20",
    category: "Experience",
  },
  {
    id: 5,
    title: "Zustand vs Jotai: 상태 관리 라이브러리 비교",
    excerpt: "경량 상태 관리 라이브러리로 인기를 얻고 있는 Zustand와 Jotai를 비교해봅니다. 각각의 장단점과 어떤 상황에서 어떤 라이브러리를 선택하면 좋을지 알아봅니다...",
    date: "2026.01.05",
    category: "Dev",
  },
]

export default function PostsPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredPosts = activeCategory === "All" 
    ? posts 
    : posts.filter(post => post.category === activeCategory)

  return (
    <div className="space-y-10">
      {/* Category Filter */}
      <nav className="flex flex-wrap gap-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              "transition-all",
              activeCategory === category
                ? "text-foreground font-semibold text-base"
                : "text-muted-foreground hover:text-foreground text-sm"
            )}
          >
            {category}
          </button>
        ))}
      </nav>

      {/* Posts List */}
      <div className="space-y-8">
        {filteredPosts.map((post) => (
          <article 
            key={post.id} 
            className="group cursor-pointer space-y-2"
          >
            <h2 className="text-lg font-medium text-foreground group-hover:underline underline-offset-4">
              {post.title}
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <time>{post.date}</time>
              <span>{post.category}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
