const isDevelopment = process.env.NODE_ENV !== "production";

// Next.js inlines its bootstrap scripts, so script-src needs 'unsafe-inline'
// unless every page opts into per-request nonces (which disables static
// rendering). Everything else is locked down to this origin.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  // The site is a single page; old section routes redirect permanently (308).
  async redirects() {
    return [
      // Old Vercel URL (still indexed with an outdated CV): consolidate on the custom domain.
      {
        source: "/:path*",
        has: [{ type: "host", value: "v0-personal-portfolio-website-pink-ten.vercel.app" }],
        destination: "https://dev.criollolabs.com/:path*",
        permanent: true,
      },
      { source: "/:lang(en|es)/projects", destination: "/:lang#projects", permanent: true },
      { source: "/:lang(en|es)/experience", destination: "/:lang#experience", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
