'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/site';
import { Logo } from './Logo';
import type { Post } from '@/lib/posts';

/** Header of the "Magazin" view: shop sign and awning. */
export function ShopHeader() {
  const pathname = usePathname();
  return (
    <header className="shop-header only-magazin">
      <div className="shop-sign">
        <Link href="/" className="shop-name"><Logo size={44} />La Doi Pași de IT</Link>
        <nav aria-label="Magazin">
          {navItems.map((item) => (
            <Link key={item.link} href={item.link} aria-current={pathname === item.link ? 'page' : undefined}>
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
      <div className="shop-awning" aria-hidden="true" />
    </header>
  );
}

/** Header of the "Editor" view: file explorer and the open tab. */
export function EditorChrome({ posts }: { posts: Post[] }) {
  const pathname = usePathname();
  const pages = [
    { href: '/', file: 'index.mdx' },
    ...navItems.map(({ link }) => ({ href: link, file: `${link.slice(1)}.mdx` }))
  ];
  const postFiles = posts.map(({ slug, title }) => ({ href: `/b/${slug}`, file: `${slug}.mdx`, title }));
  const open = [...pages, ...postFiles].find(({ href }) => href === pathname);

  const fileLink = ({ href, file, title }: { href: string; file: string; title?: string }) => (
    <li key={href}>
      <Link href={href} title={title} aria-current={pathname === href ? 'page' : undefined}>{file}</Link>
    </li>
  );

  return (
    <header className="editor-chrome only-editor">
      <nav className="editor-explorer" aria-label="Fișiere">
        <Link href="/" className="editor-project"><Logo size={24} />ladoipasideit</Link>
        <ul>{pages.map(fileLink)}</ul>
        <p>b/</p>
        <ul className="editor-folder">{postFiles.map(fileLink)}</ul>
      </nav>
      <div className="editor-tabs" aria-hidden="true">
        <span>{open?.file ?? '404.mdx'}</span>
      </div>
    </header>
  );
}
