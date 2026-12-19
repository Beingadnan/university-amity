import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    // Short public addresses for the Amity pages: /amity/mba is served by the /amity/online-mba page.
    // Real routes (/amity/fees, /amity/about ...) are matched before this rewrite runs.
    return [{ source: "/amity/:course", destination: "/amity/online-:course" }];
  },
  async redirects() {
    // The Amity ad pages moved from the root of online.successmentorix.com to /amity on the main site.
    return [
      { source: "/online-:course(ba|ba-journalism-mass-communication|bba|bca|bcom|bcom-honours|ma-journalism-mass-communication|ma-public-policy|mba|mca|mcom-financial-management|msc-data-science)", destination: "/amity/:course", permanent: true },
      { source: "/amity/online-:course", destination: "/amity/:course", permanent: true },
      { source: "/fees", destination: "/amity/fees", permanent: true },
      { source: "/thank-you", destination: "/amity/thank-you", permanent: false },
      // Common addresses people type or bookmark from other comparison sites.
      { source: "/all-programs", destination: "/courses", permanent: true },
      { source: "/offers", destination: "/scholarship", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-conditions", destination: "/terms", permanent: true },
      { source: "/universities-compare", destination: "/compare", permanent: true },
      { source: "/top-universities-colleges", destination: "/top-universities", permanent: true },
      { source: "/top-universities-colleges/:course", destination: "/top-universities/:course", permanent: true },
      { source: "/map-page", destination: "/sitemap", permanent: true },
      { source: "/pro-insight", destination: "/college-predictor", permanent: true },
      { source: "/clikpick", destination: "/compare", permanent: true },
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/blog/:slug", destination: "/blogs/:slug", permanent: true },
      // Numbered URLs from the first version of successmentorix.com (SEO audit item C2).
      { source: "/courses/1", destination: "/courses/mba-amity-university", permanent: true },
      { source: "/courses/2", destination: "/courses/online-mba-manipal-university-jaipur", permanent: true },
      { source: "/courses/9", destination: "/courses/online-mba-manipal-university-jaipur", permanent: true },
      { source: "/courses/3", destination: "/courses/online-bba-amity-university", permanent: true },
      { source: "/courses/4", destination: "/courses/online-mca-amity-university", permanent: true },
      { source: "/courses/5", destination: "/courses/online-bca-amity-university", permanent: true },
      { source: "/courses/6", destination: "/courses/online-mcom-amity-university", permanent: true },
      { source: "/courses/7", destination: "/courses/online-bcom-amity-university", permanent: true },
      { source: "/courses/8", destination: "/courses/online-ma-amity-university", permanent: true },
      { source: "/courses/10", destination: "/courses/online-mba-sikkim-manipal-university", permanent: true },
      { source: "/courses/11", destination: "/courses/online-mba-uttaranchal-university", permanent: true },
      { source: "/universities/1", destination: "/universities/amity-university", permanent: true },
      { source: "/universities/2", destination: "/universities/uttaranchal-university", permanent: true },
      { source: "/universities/3", destination: "/universities/sikkim-manipal-university", permanent: true },
      { source: "/universities/4", destination: "/universities/manipal-university-jaipur", permanent: true },
      { source: "/universities/5", destination: "/universities", permanent: true },
      { source: "/universities/6", destination: "/universities", permanent: true },
      { source: "/top-universities/online-:deg(mba|mca|mcom|ma|bba|bca|bcom|ba)", destination: "/top-universities/:deg-online", permanent: true },
    ];
  },
};

export default nextConfig;
