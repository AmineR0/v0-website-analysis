"use client"

import { useEffect, useRef } from "react"

const slot = process.env.NEXT_PUBLIC_ADSENSE_ARTICLE_SLOT

export function ArticleAd({ language }: { language: "ar" | "fr" }) {
  const requested = useRef(false)
  const element = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!element.current || requested.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || requested.current) return
      requested.current = true
      observer.disconnect()
      const host = window as Window & { adsbygoogle?: object[] }
      try { (host.adsbygoogle ||= []).push({}) } catch { /* A blocked ad must not interrupt the calculator. */ }
    }, { rootMargin: "200px" })
    observer.observe(element.current)
    return () => observer.disconnect()
  }, [])
  if (!slot || !/^\d{10}$/.test(slot)) return null
  const label = language === "ar" ? "إعلان" : "Publicité"
  return <aside ref={element} aria-label={label} className="mx-auto my-8 min-h-32 max-w-4xl text-center">
    <p className="text-xs text-muted-foreground">{label}</p>
    <ins className="adsbygoogle block" data-ad-client="ca-pub-1097439023725884" data-ad-slot={slot}
      data-ad-format="auto" data-full-width-responsive="true" />
  </aside>
}
