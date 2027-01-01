import { readable } from 'svelte/store'
import { browser } from '$app/environment'
import { articles } from './registry'
import type { ArticleMeta } from './types'

export type NewsItem = Omit<ArticleMeta, 'component'>

type SerializedItem = Omit<NewsItem, 'publishedAt' | 'updatedAt'> & {
  publishedAt: string
  updatedAt?: string
}

// Refresh just the news when returning to an old tab, preserving filters and contact drafts.
export const newsFeed = readable<NewsItem[]>(articles, (set) => {
  if (!browser) return

  let loading = false
  const controller = new AbortController()
  async function refresh() {
    if (loading || document.hidden) return
    loading = true
    try {
      const result = await fetch('/news.json', {
        cache: 'no-cache',
        signal: controller.signal,
      })
      if (!result.ok) return
      const items: SerializedItem[] = await result.json()
      if (!Array.isArray(items) || !items.length) return
      set(
        items.map((item) => ({
          ...item,
          publishedAt: new Date(item.publishedAt),
          updatedAt: item.updatedAt ? new Date(item.updatedAt) : undefined,
        })),
      )
    } catch {
      // Keep the prerendered articles available if the network is unavailable.
    } finally {
      loading = false
    }
  }
  function restore(event: PageTransitionEvent) {
    if (event.persisted) void refresh()
  }
  document.addEventListener('visibilitychange', refresh)
  window.addEventListener('pageshow', restore)
  return () => {
    controller.abort()
    document.removeEventListener('visibilitychange', refresh)
    window.removeEventListener('pageshow', restore)
  }
})
