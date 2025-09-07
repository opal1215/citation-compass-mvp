/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'citationcompass.com' }],
        destination: 'https://www.citationcompass.com/:path*',
        permanent: true
      }
    ]
  }
}
export default nextConfig
