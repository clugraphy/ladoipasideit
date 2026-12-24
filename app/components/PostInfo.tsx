import { getPost } from '@/lib/posts';

/** Date and tags of a post, shown in lists by the views that have room for them. */
export async function PostInfo({ slug }: { slug: string }) {
  const { date, tags } = await getPost(slug);
  const [year, month, day] = date.split('-');
  return (
    <span className="post-info">
      <time dateTime={date}><b>{day}.{month}</b> <small>{year}</small></time>{' '}
      <span className="post-info-tags">{tags.join(', ')}</span>
    </span>
  );
}
