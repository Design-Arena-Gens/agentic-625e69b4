import Link from 'next/link';

export default function PostCard({ post }) {
  return (
    <article className="card">
      <h3>
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <div className="meta">
        {post.date ? new Date(post.date).toLocaleDateString('fr-FR') : ''}
      </div>
      <p>{post.excerpt}</p>
      <Link href={`/blog/${post.slug}`}>Lire ?</Link>
    </article>
  );
}
