/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['utfs.io', 'mir-s3-cdn-cf.behance.net'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'utfs.io',
        port: ''
      },
      {
        protocol: 'https',
        hostname: '**.behance.net',
        port: ''
      }
    ]
  }
}

module.exports = nextConfig
