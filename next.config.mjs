/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true
  },
  redirects: async () => {
    // 301 root domain to www
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'citationcompass.com' }],
        destination: 'https://www.citationcompass.com/:path*',
        permanent: true,
      }
    ]
  },
}
export default nextConfig
