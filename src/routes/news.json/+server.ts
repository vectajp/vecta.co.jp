import { json } from '@sveltejs/kit'
import { articles } from '$lib/articles/registry'

export const prerender = true

export const GET = () =>
  json(articles.map(({ component: _component, ...article }) => article))
