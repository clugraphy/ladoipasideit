import './globals.css';
import './views/views.css';
import './views/magazin.css';
import './views/editor.css';
import './views/chat.css';
import type { Metadata } from 'next';
import { Barlow_Condensed, Inter, JetBrains_Mono } from 'next/font/google';
import { ChatBox } from './components/ChatBox';
import { GoogleAnalytics } from './components/GoogleAnalytics';
import { ViewTransition } from 'react';
import { NavBar } from './components/NavBar';
import { TvNoiseTransition } from './components/CrackedScreenTransition';
import { BackgroundLines } from '@/components/ui/background-lines';
import { ViewSwitcher } from './components/ViewSwitcher';
import { EditorChrome, ShopHeader } from './components/ViewChrome';
import { getPosts } from '@/lib/posts';
import { siteUrl } from '@/lib/site';
import { viewInitScript } from '@/lib/views';

const inter = Inter({ subsets: ['latin'] });
// Only used by the alternative views, so they are fetched when needed.
const shopFont = Barlow_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '700', '800'],
  variable: '--font-shop',
  preload: false
});
const editorFont = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-editor',
  preload: false
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'La Doi Pasi de IT',
    template: '%s | La Doi Pasi de IT'
  },
  description: 'Full Stack Developer, La Doi Pasi de IT, travelling in my spare time.'
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const posts = await getPosts();

  return (
    <html
      lang="en"
      className={`${inter.className} ${shopFont.variable} ${editorFont.variable} h-full dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: viewInitScript }} />
      </head>
      <body className="antialiased tracking-tight min-h-full flex flex-col bg-background text-foreground">
        <ViewSwitcher />
        <NavBar />
        <ShopHeader />
        <EditorChrome posts={posts} />
        <div className="flex-1 flex flex-col">
          <main className="flex-1 max-w-[60ch] mx-auto w-full space-y-6 p-8">
            <BackgroundLines className="site-canvas">
              <TvNoiseTransition>
                <ViewTransition name="test">{children}</ViewTransition>
              </TvNoiseTransition>
            </BackgroundLines>
          </main>
        </div>
        <Footer />
        <ChatBox />
        <GoogleAnalytics measurementId="G-4DXVWFL2BM" />
      </body>
    </html>
  );
}

function Footer() {
  const links = [
    { name: '@clugraphy', url: 'https://x.com/clugraphy' },
    { name: 'youtube', url: 'https://www.youtube.com/@clugraphy' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/alexandru-catalin-stroe/' },
    { name: 'github', url: 'https://github.com/clugraphy' }
  ];

  return (
    <footer className="site-footer mt-12 text-center">
      <div className="flex justify-center space-x-4 tracking-tight">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 dark:text-gray-500 hover:text-blue-500 transition-colors duration-200"
          >
            {link.name}
          </a>
        ))}
      </div>
    </footer>
  );
}
