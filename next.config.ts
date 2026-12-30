import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lisa moved from Belmont to Long Beach (2026-12-30). Old ad links and bookmarks go to the
  // Long Beach page; Next carries the query string (gclid) over.
  async redirects() {
    const old =
      "belmont|san-carlos|san-mateo|redwood-city|menlo-park|foster-city|burlingame|millbrae|hillsborough|woodside|atherton|half-moon-bay";
    return [
      {
        source: `/:service(dog-walking|pet-sitting)/:city(${old})`,
        destination: "/:service/long-beach",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
