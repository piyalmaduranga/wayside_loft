/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kapumuyablpuibhumzdj.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/rooms-imgs/**",
      },
      {
        protocol: "https",
        hostname: "cmvuxhnuhsbtpmbusmfv.storage.supabase.co",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cmvuxhnuhsbtpmbusmfv.supabase.co",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/**",
      }
    ],
  },

  async redirects() {
    return [
      {
        source: "/reach-service",
        destination: "/",
        permanent: true,
      },
      {
        source: "/services/reach-service",
        destination: "/",
        permanent: true,
      },
      {
        source: "/rooms/wayside-loft-standed-room",
        destination: "/rooms",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/api/guests",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          {
            key: "Access-Control-Allow-Origin",
            value: process.env.NEXT_PUBLIC_BACK_OFFICE_URL,
          },
          { key: "Access-Control-Allow-Methods", value: "GET" },
          {
            key: "Access-Control-Allow-Headers",
            value:
              "Authorization, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
