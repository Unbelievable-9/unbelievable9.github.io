import { getCollection } from 'astro:content'

export const url = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path
export async function posts() {
  const entries = await getCollection('blog', ({data}) => !data.draft)
  return entries.sort((a,b) => b.data.date.localeCompare(a.data.date))
}
