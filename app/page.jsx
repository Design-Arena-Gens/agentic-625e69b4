import Link from 'next/link';
import { getAllPosts } from '../lib/posts';

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <>
      <section className="hero">
        <div>
          <h1>Cr?ez votre site ??WordPress?? moderne</h1>
          <p>
            Un front-end rapide et moderne propuls? par Next.js, avec un blog, des pages,
            et un design propre. D?ploy? sur Vercel en quelques minutes.
          </p>
          <Link className="cta" href="/blog">Voir le blog</Link>
        </div>
        <div>
          <div className="card">
            <h3>Pourquoi ce site??</h3>
            <p>
              Simplicit?, performance, SEO et un flux de travail moderne. ?crivez en Markdown,
              publiez en un clic.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2>Articles r?cents</h2>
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
      </section>
    </>
  );
}
