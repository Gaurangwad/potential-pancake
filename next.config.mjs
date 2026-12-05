/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(self \"https://checkout.razorpay.com\")" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  // Keep pdfjs out of the server bundle so its ESM worker resolves from
  // node_modules at runtime. Works under both Turbopack (Next 16 default) and
  // webpack — no bundler-specific config needed.
  serverExternalPackages: ["pdfjs-dist"],
  // The pdfjs worker is loaded via a runtime path string, so the file tracer
  // can't see it. Force it into the /api/audit serverless function on Vercel,
  // otherwise PDF parsing would fail with a missing-worker error in production.
  outputFileTracingIncludes: {
    "/api/audit": ["./node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs"],
  },
};

export default nextConfig;
