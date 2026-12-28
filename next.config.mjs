/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The projects page is now part of the home page.
    return [{ source: '/work', destination: '/#projects', permanent: true }];
  },
};

export default nextConfig;
