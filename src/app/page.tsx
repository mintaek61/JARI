"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const keywords = [
  "React를 사랑하는",
  "사용자 경험을 중시하는",
  "성장을 즐기는",
  "디테일에 집착하는",
  "끊임없이 배우는",
]
const longestKeyword = keywords.reduce((longest, keyword) =>
  keyword.length > longest.length ? keyword : longest
, "")

export default function HomePage() {
  const [currentKeyword, setCurrentKeyword] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [displayText, setDisplayText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Typing effect
  useEffect(() => {
    const targetText = keywords[currentKeyword]
    
    if (isTyping) {
      if (displayText.length < targetText.length) {
        const timeout = setTimeout(() => {
          setDisplayText(targetText.slice(0, displayText.length + 1))
        }, 100)
        return () => clearTimeout(timeout)
      } else {
        const timeout = setTimeout(() => {
          setIsTyping(false)
        }, 2000)
        return () => clearTimeout(timeout)
      }
    } else {
      if (displayText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, 50)
        return () => clearTimeout(timeout)
      } else {
        setCurrentKeyword((prev) => (prev + 1) % keywords.length)
        setIsTyping(true)
      }
    }
  }, [displayText, isTyping, currentKeyword])

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section 
        className={cn(
          "space-y-6 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight text-balance leading-snug">
              {"안녕하세요,"}
              <br />
              <span className="relative inline-flex min-h-[1.5em] items-center">
                <span className="invisible">{longestKeyword}</span>
                <span className="absolute inset-0 inline-flex items-center">
                  <span className="text-primary">{displayText || "\u00A0"}</span>
                  <span className="animate-pulse ml-0.5 text-primary">|</span>
                </span>
              </span>
              <br />
              {"프론트엔드 개발자 오민택입니다."}
            </h1>
            <p
              className={cn(
                "mt-6 text-muted-foreground leading-relaxed text-pretty transition-all duration-700 delay-200",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              사용자 경험을 중시하는 웹 개발자입니다.
              깔끔한 코드와 직관적인 인터페이스를 만드는 것을 좋아합니다.
              React, TypeScript, Next.js를 주로 사용합니다.
            </p>
          </div>

          <Image
            src="/images/portfolio-profile-image.png"
            alt="오민택 프로필 사진"
            width={200}
            height={200}
            sizes="(max-width: 640px) 140px, 200px"
            quality={95}
            className="h-[200px] w-[200px] rounded-full object-cover object-center shrink-0"
            priority
          />
        </div>
      </section>

      {/* Quick Links */}
      <section 
        className={cn(
          "space-y-6 transition-all duration-700 delay-300",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <div className="grid gap-4">
          {[
            { href: "/posts", title: "Posts", desc: "개발 관련 글과 경험을 공유합니다" },
            { href: "/projects", title: "Projects", desc: "개인 프로젝트와 작업물을 소개합니다" },
            { href: "/guestbook", title: "Guestbook", desc: "방문자 여러분의 메시지를 남겨주세요" },
          ].map((link, index) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={cn(
                "group flex items-center justify-between py-4 border-b border-border hover:border-foreground transition-all duration-300",
                "hover:pl-2"
              )}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              <div>
                <h2 className="font-medium text-foreground">{link.title}</h2>
                <p className="text-sm text-muted-foreground">{link.desc}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section 
        className={cn(
          "space-y-4 transition-all duration-700 delay-500",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {["React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js"].map((tech, index) => (
            <span 
              key={tech}
              className="px-3 py-1 text-sm rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors cursor-default"
              style={{ animationDelay: `${600 + index * 100}ms` }}
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section 
        className={cn(
          "space-y-4 transition-all duration-700 delay-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Contact</h2>
        <div className="flex flex-wrap gap-4 text-sm">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
          >
            GitHub
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
          >
            LinkedIn
          </a>
          <a 
            href="mailto:contact@example.com"
            className="text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
          >
            Email
          </a>
        </div>
      </section>
    </div>
  )
}
