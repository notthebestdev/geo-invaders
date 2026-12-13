// The site is served from the root of the custom domain (geo.justinn.dev),
// so no basePath is needed.
const nextConfig = {
    output: "export",
    images: {
        unoptimized: true,
    },
};

export default nextConfig;
