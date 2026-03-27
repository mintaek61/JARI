"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "next-themes"
import { siteMetadata } from "@/constants/site-metadata"

export default function GuestbookPage() {
  const commentRef = useRef<HTMLDivElement>(null)
  const { resolvedTheme } = useTheme()
  const repo = siteMetadata.comments.utterances.repo

  useEffect(() => {
    if (!commentRef.current) return

    // Clear existing utterances
    const existingScript = commentRef.current.querySelector("script")
    if (existingScript) {
      existingScript.remove()
    }
    
    const existingUtterances = commentRef.current.querySelector(".utterances")
    if (existingUtterances) {
      existingUtterances.remove()
    }

    const script = document.createElement("script")
    script.src = "https://utteranc.es/client.js"
    script.async = true
    script.crossOrigin = "anonymous"
    
    script.setAttribute("repo", repo)
    script.setAttribute("issue-term", "pathname")
    script.setAttribute("label", "guestbook")
    script.setAttribute("theme", resolvedTheme === "dark" ? "github-dark" : "github-light")

    commentRef.current.appendChild(script)
  }, [repo, resolvedTheme])

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Guestbook</h1>
        <p className="text-muted-foreground">
          방문해 주셔서 감사합니다. GitHub 계정으로 로그인하여 메시지를 남겨주세요.
        </p>
      </section>

      {/* Utterances Comments */}
      <section className="min-h-[300px]">
        <div ref={commentRef} />
      </section>

      {/* Info */}
      <section className="text-sm text-muted-foreground border-t border-border pt-8">
        <p>
          이 방명록은 GitHub Issues 기반의{" "}
          <a 
            href="https://utteranc.es" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground transition-colors"
          >
            Utterances
          </a>
          를 사용합니다.
        </p>
      </section>
    </div>
  )
}
