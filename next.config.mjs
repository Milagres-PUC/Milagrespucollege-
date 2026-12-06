/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    // Older news rows in the database point to /news/<file>.webp; serve them from the organised images folder.
    return [{ source: '/news/:file(.*\\.webp)', destination: '/images/news/:file' }];
  },
  async redirects() {
    return [
      { source: '/admissions/prospectus', destination: '/admissions/process', permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
