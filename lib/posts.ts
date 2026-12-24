import { readdir } from 'node:fs/promises';
import path from 'node:path';

export type Post = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
};

/** Reads a post's details from the `metadata` its own MDX file exports. */
export async function getPost(slug: string): Promise<Post> {
  const { metadata } = await import(`@/app/b/${slug}/page.mdx`);
  return { slug, title: metadata.title, date: metadata.date, tags: metadata.tags };
}

/** Every post under app/b, newest first. */
export async function getPosts(): Promise<Post[]> {
  const entries = await readdir(path.join(process.cwd(), 'app', 'b'), {
    recursive: true,
    withFileTypes: true
  });
  const slugs = entries
    .filter((entry) => entry.isFile() && entry.name === 'page.mdx')
    .map((entry) => path.basename(entry.parentPath));
  const posts = await Promise.all(slugs.map(getPost));
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}
