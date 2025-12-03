import Link from 'next/link';
import { getAllPosts } from '../../lib/posts';

export const metadata = {
  title: 'Blog',
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  return (
    <>
      <h1>Blog</h1>
      <div className="grid">
        {posts.map((post) => (
          <article key={post.slug} className="card">
            <h3>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            <div className="meta">
              {post.date ? new Date(post.date).toLocaleDateString('fr-FR') : ''}
            </div>
            <p>{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`}>Lire ?</Link>
          </article>
        ))}
      </div>
    </>
  );
}
