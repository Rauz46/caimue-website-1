/** @type {import('next').NextConfig} */
const nextConfig = {
    typescript: {
        // !! WARN !!
        // Dangerously allow production builds to successfully complete even if
        // your project has type errors.
        ignoreBuildErrors: true,
    },
    async redirects() {
        // TeqThots was rebranded to TeqDots (July 2026)
        return [
            { source: "/channels/teqthots", destination: "/channels/teqdots", permanent: true },
            { source: "/platforms/teqthots", destination: "/platforms/teqdots", permanent: true },
            // "/collaborate" never existed; send it to the contact page instead of a 404
            { source: "/collaborate", destination: "/contact", permanent: false },
            // v7 site map: brands and creators pages became For Brands and For Artists
            { source: "/brands", destination: "/for-brands", permanent: true },
            { source: "/creators", destination: "/for-artists", permanent: true },
            // SEO (4 Dec 2026): the old site's pages are no longer linked; send them (and any links or rankings they
            // still have) to the closest live page instead of letting search engines index outdated content
            { source: "/platforms", destination: "/originals", permanent: true },
            { source: "/platforms/:path*", destination: "/originals", permanent: true },
            { source: "/channels/:path*", destination: "/originals", permanent: true },
            { source: "/process", destination: "/for-brands", permanent: true },
            { source: "/team", destination: "/about", permanent: true },
        ];
    },
    async headers() {
        return [
            // dev.caimue.com mirrors the site for previews: keep it out of every index so it never competes with
            // www.caimue.com as duplicate content
            { source: "/:path*", has: [{ type: "host", value: "dev.caimue.com" }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
            // llms.txt is plain text for answer engines
            { source: "/llms.txt", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
        ];
    },
};

export default nextConfig;
