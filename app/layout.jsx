import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Mon Site',
  description: 'Site type WordPress propuls? par Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="logo">MonSite</Link>
            <nav className="nav">
              <Link href="/blog">Blog</Link>
              <Link href="/about">? propos</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </header>
        <main className="container">
          {children}
        </main>
        <footer className="site-footer">
          <div className="container">? {new Date().getFullYear()} MonSite ? Tous droits r?serv?s</div>
        </footer>
      </body>
    </html>
  );
}
