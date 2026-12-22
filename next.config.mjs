/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
 
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Which language "/" opens: the one picked with the ENG / ESP switch (cookie "lang"),
  // then Spanish when the browser prefers it, and English otherwise.
  // /en and /es always open their own language.
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "cookie", key: "lang", value: "es" }],
        destination: "/es",
        permanent: false,
      },
      {
        source: "/",
        missing: [{ type: "cookie", key: "lang" }],
        has: [{ type: "header", key: "accept-language", value: "es([-,;].*)?" }],
        destination: "/es",
        permanent: false,
      },
      // The CV had a single address before there was one per language.
      {
        source: "/cv/Leonardo-Cagliero-CV.pdf",
        destination: "/cv/Leonardo-Cagliero-CV-EN.pdf",
        permanent: false,
      },
    ]
  },
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/en" }], afterFiles: [], fallback: [] }
  },
}

export default nextConfig
