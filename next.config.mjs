/** @type {import('next').NextConfig} */
const nextConfig = {
  // 关闭 typedRoutes，避免运行时字符串 href 触发类型检查错误
  async redirects() {
    // 301 root domain to www
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'citationcompass.com' }],
        destination: 'https://www.citationcompass.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

