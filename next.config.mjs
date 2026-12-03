/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  /*
   * ── THIS BRANCH SERVES THE CLEAN PORTFOLIO AT / ───────────────────────────
   * The `clean-portfolio` branch is deployed as its own site. Its front door is
   * the clean version in app/work, and the original map experience stays
   * reachable at /realm. `main` keeps the map at /.
   *
   * A rewrite, not a redirect, so the address bar stays at "/".
   * `beforeFiles` is what lets it win over app/page.tsx, which also claims "/".
   */
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/work" }],
    };
  },
};

export default nextConfig;
