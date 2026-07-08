import rss, { type RSSFeedItem } from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { getOwnerInfo } from '../utils/site-config';

export async function GET(context: { site: URL }) {
  const owner = getOwnerInfo();
  const posts = await getCollection('blog');

  // Sort by publishedAt descending
  posts.sort((a, b) => {
    const dateA = new Date(a.data.publishedAt).getTime();
    const dateB = new Date(b.data.publishedAt).getTime();
    return dateB - dateA;
  });

  const items: RSSFeedItem[] = posts.map((post) => ({
    title: post.data.title,
    description: post.data.summary,
    pubDate: post.data.publishedAt,
    link: `/blog/${post.id.split('/').pop()?.replace(/\.md$/, '') ?? ''}`,
    categories: [post.data.category, ...post.data.tags],
    // Use the post body rendered as HTML description
    content: post.body ?? '',
  }));

  return rss({
    title: "Mark's Blog",
    description: owner.description,
    site: context.site,
    items,
    // Custom data
    customData: `<language>zh-CN</language>`,
    // Add self-reference so readers discover the feed
    stylesheet: '',
  });
}
