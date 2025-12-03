import { getAllPosts, getPostBySlug } from '../../../lib/posts';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  return { title: post.title, description: post.excerpt };
}

export default function BlogPostPage({ params }) {
  const post = getPostBySlug(params.slug);
  return (
    <article className="prose">
      <h1>{post.title}</h1>
      <div className="meta">
        {post.date ? new Date(post.date).toLocaleDateString('fr-FR') : ''}
      </div>
      <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
    </article>
  );
}
