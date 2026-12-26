import rss from '@astrojs/rss'
import { posts, url } from '../posts'
import type { APIRoute } from 'astro'
export const GET: APIRoute = async ({site}) => rss({
  title: 'Jack Zhao', description: 'Engineering notes', site: new URL(url(), site),
  items: (await posts()).map(({data}) => ({
    title: data.title, link: url(data.path+'/'),
    pubDate: new Date(data.date.slice(0,10)),
  })),
})
