/** @type {import('next').NextConfig} */
const path = require('path')



const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
        port: '',
        pathname: '**',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/apis/:path*',
        // destination: 'https://api-dot-nabc-nextjs-templates.uc.r.appspot.com/:path*',
        destination: 'http://127.0.0.1:3000/apis/:path*',
      },
    ];
  },

  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}


// // next.config.js
// module.exports = {
//   // ... other configuration options
//   future: {
//     webpack5: true,
//   },
//   experimental: {
//     ignoreBuildErrors: true,
//   },
// };

//
// module.exports = {
//   typescript: {
//     // !! WARN !!
//     // Dangerously allow production builds to successfully complete even if
//     // your project has type errors.
//     // !! WARN !!
//     ignoreBuildErrors: true,
//   },
// }


// module.exports = {
//   devServer: {
//     proxy: {
//       '/apis': {
//         target: 'http://localhost:3000', // Replace with your back-end server URL
//         pathRewrite: { '^/apis': '' }, // Optional: Remove '/api' prefix from request paths
//       },
//     },
//   },
// };

// module.exports = {
//   // ... other Next.js configurations
//
//   async rewrites() {
//     return [
//       {
//         source: '/api/:path*',
//         destination: `http://localhost:3000/api/:path*`, // Replace with your backend's actual port if needed
//       },
//     ];
//   },
// };


module.exports = nextConfig
