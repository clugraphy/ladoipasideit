export const siteUrl = new URL('https://ladoipasideit.ro');
/** Answers the chat box. It runs in the DurableBots project, see its docs/chat.md. */
export const chatUrl =
  process.env.NEXT_PUBLIC_CHAT_URL ??
  'https://durablebots.alexandru-catalin-stroe.workers.dev/chat';
export const contactEmail = 'alexandru.catalin.stroe@gmail.com';

export const navItems = [
  { name: 'Projects', link: '/projects' },
  { name: 'Work', link: '/work' },
  { name: 'Contact', link: '/contact' }
];
