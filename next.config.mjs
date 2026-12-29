/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets other devices on the local network open the dev server.
  allowedDevOrigins: ['192.168.29.162'],
  async redirects() {
    // The projects page is now part of the home page.
    return [{ source: '/work', destination: '/#projects', permanent: true }];
  },
};

export default nextConfig;
