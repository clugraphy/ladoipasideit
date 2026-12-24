import type { NextConfig } from 'next';
import createMDX from '@next/mdx';
import postgres from 'postgres';

const nextConfig: NextConfig = {
  pageExtensions: ['mdx', 'ts', 'tsx'],
  output: 'standalone',
  poweredByHeader: false,
  experimental: {
    mdxRs: true
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
      ]
    }];
  },
  async redirects() {
    const url = process.env.POSTGRES_URL;
    if (!url) {
      return [];
    }

    const urlOptions = new URL(url).searchParams;
    const ssl = urlOptions.has('sslmode') || urlOptions.has('ssl') || process.env.PGSSLMODE
      ? undefined
      : 'allow';
    const sql = postgres(url, { ssl });
    try {
      const redirects = await sql<{ source: string; destination: string; permanent: boolean | null }[]>`
        SELECT source, destination, permanent
        FROM redirects;
      `;
      return redirects.map(({ source, destination, permanent }) => ({
        source,
        destination,
        permanent: Boolean(permanent)
      }));
    } finally {
      await sql.end({ timeout: 5 });
    }
  }
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
