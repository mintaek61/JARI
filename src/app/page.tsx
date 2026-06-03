"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ContactIconLink } from "@/components/ContactIconLink"
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons/SocialIcons"
import { homeTechStackRows } from "@/constants/home-tech-stack"
import { getGmailComposeUrl, siteMetadata } from "@/constants/site-metadata"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const keywords = [
  "사용자 경험을 중시하는",
  "지속적으로 성장중인",
  "소통이 유연한",
  "비즈니스 임팩트를 고민하는",
  "AI 기반으로 자동화하는",
]
const longestKeyword = keywords.reduce((longest, keyword) =>
  keyword.length > longest.length ? keyword : longest
, "")

const contactLinks = [
  {
    href: siteMetadata.author.social.github,
    label: "GitHub",
    icon: GithubIcon,
  },
  {
    href: siteMetadata.author.social.linkedIn,
    label: "LinkedIn",
    icon: LinkedinIcon,
  },
  {
    href: getGmailComposeUrl(siteMetadata.author.bio.email),
    label: "Email",
    icon: MailIcon,
  },
] as const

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
    <div className="home-page space-y-14">
      {/* Hero Section */}
      <section 
        className={cn(
          "space-y-5.5 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <div className="flex flex-col gap-5.5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight text-balance leading-snug">
              {"안녕하세요,"}
              <br />
              <span className="relative inline-flex min-h-[1.5em] items-center whitespace-nowrap">
                <span className="invisible whitespace-nowrap">{longestKeyword}</span>
                <span className="absolute inset-0 inline-flex items-center whitespace-nowrap">
                  <span className="text-primary whitespace-nowrap">{displayText || "\u00A0"}</span>
                  <span className="animate-pulse ml-0.5 text-primary">|</span>
                </span>
              </span>
              <br />
              {"프론트엔드 개발자 오민택입니다."}
            </h1>
            <div
              className={cn(
                "mt-5.5 space-y-3.5 transition-all duration-700 delay-200",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Contact
              </h2>
              <div className="flex flex-wrap items-center gap-3 overflow-visible pb-1">
                {contactLinks.map((link) => (
                  <ContactIconLink key={link.label} {...link} />
                ))}
              </div>
            </div>
          </div>

          <Image
            src="/images/portfolio-profile-image.png"
            alt="오민택 프로필 사진"
            width={200}
            height={200}
            sizes="(max-width: 640px) 190px, 200px"
            quality={95}
            className="h-[190px] w-[190px] sm:h-[200px] sm:w-[200px] rounded-full object-cover object-center shrink-0"
            priority
          />
        </div>
      </section>

      {/* Quick Links */}
      <section 
        className={cn(
          "space-y-5.5 transition-all duration-700 delay-300",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <div className="grid gap-3.5">
          {[
            { href: "/posts", title: "Posts", desc: "개발 관련 글과 경험을 공유합니다" },
            { href: "/projects", title: "Projects", desc: "개인 프로젝트와 작업물을 소개합니다" },
            { href: "/guestbook", title: "Guestbook", desc: "방문자 여러분의 메시지를 남겨주세요" },
          ].map((link, index) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={cn(
                "group flex items-center justify-between py-[15px] border-b border-border hover:border-foreground transition-all duration-300",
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
          "space-y-3.5 transition-all duration-700 delay-400",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Tech Stack</h2>
        <div className="flex flex-col gap-[11px]">
          {homeTechStackRows.map((row) => (
            <ul key={row[0]} className="flex flex-wrap gap-2">
              {row.map((tech) => (
                <li key={tech}>
                  <span className="inline-block px-3 py-1 text-sm rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground">
                    {tech}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>
    </div>
  )
}
