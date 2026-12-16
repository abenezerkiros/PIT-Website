// Current destinations from the redirect sheet, with /contact live.
const byDestination = {
  "/": [
    "/car-service-washington-dc",
    "/black-car-service-dc",
    "/hourly-chauffeur-service",
    "/premier-international-transportation-washingtons-top-limo-service",
    "/services/worldwide-transportation",
    "/cherry-blossom-washington-dc-traditional-events",
    "/travel-to-see-the-cherry-blossom-season-in-washington-dc"
  ],
  "/events": [
    "/meeting-events-transportation",
    "/services/special-events",
    "/corporate-shuttle-service-washington-dc",
    "/mini-coach-bus-rental-group-chauffeur-services-in-washington-dc",
    "/services/wedding-limousine-service",
    "/services/group-transportation",
    "/meeting-events-transportation-travel-groups-district",
    "/creating-memorable-events-with-premier-group-chauffeur-services",
    "/destination-parties-exploring-the-benefits-of-group-travel",
    "/a-sophisticated-concert-experience",
    "/washington-nationals-park-transportation",
    "/the-district-of-champions-the-washington-nationals",
    "/nhl-playoffs-carolina-hurricanes-at-washington-capitals",
    "/wedding-chauffeur-packages-tailoring-services-to-your-special-day",
    "/wedding-shuttle-service-washington-dc",
    "/how-mini-coach-buses-elevate-wedding-day-transportation",
    "/buses-coaches",
    "/buses-coach-limo-rental-service-washington-dc-va-md",
    "/washington-dc-mini-coach-bus-chauffeur-services",
    "/event-planning-made-easy-with-mini-coach-bus-rentals",
    "/why-choose-a-mini-coach-bus-for-team-building-events",
    "/school-event-charter-bus-washington-dc",
    "/sports-team-charter-bus-washington-dc",
    "/shuttle-services"
  ],
  "/corporate": [
    "/corporate-transportation",
    "/business",
    "/corporate-executive-sedan-service-washington-dc",
    "/chauffeured-car-service-corporate-family-business-dc",
    "/chauffeur-vs-driver-why-the-difference-impacts-your-business",
    "/luxury-on-the-go-why-choose-corporate-chauffeurs-for-business-trips",
    "/power-meetings-on-the-move-corporate-chauffeur-solutions-in-the-capital",
    "/executive-mini-bus-rental-washington-dc"
  ],
  "/diplomatic": [
    "/private-security-and-diplomat-transportation",
    "/services/private-security-and-diplomat-transportation",
    "/security-political-celebrity-diplomat-transportation"
  ],
  "/airport-car-service": [
    "/burtonsville-md-to-washington-dca-airport-limo-black-car-service",
    "/great-falls-va-to-washington-dca-airport-limo-black-car-service",
    "/purcellville-va-to-washington-dca-airport-limo-black-car-service",
    "/gainesville-va-to-washington-dca-airport-limo-black-car-service",
    "/dulles-airport-limo-service",
    "/iad-car-service",
    "/dca-airport-car-service",
    "/bwi-car-service",
    "/signature-aviation-iad-limo-service",
    "/bwi-limo-service",
    "/bwi-limo-service-baltimore-md",
    "/dulles-limousine-service-cost",
    "/dulles-limousine-cost-near-reston-northern-va-2025",
    "/how-a-dulles-limousine-service-works-complete-guide",
    "/why-a-dulles-limo-is-the-smartest-choice-for-dc-metro-travel",
    "/exploring-dulles-va-to-washington-dc",
    "/car-service-to-dca",
    "/the-travelers-guide-to-car-service-dca",
    "/signature-flight-support-dca-car-service",
    "/signature-flight-support-bwi-car-service",
    "/atlantic-aviation-iad-limo-service",
    "/private-aviation",
    "/private-aviation-airlines-jet-washington-dc-virginia"
  ],
  "/contact": [
    "/get-a-quote",
    "/reservation",
    "/reservations",
    "/reservation-book-now-washington-dc-virginia-maryland",
    "/contact-us-pit-drives-washington-dc-limousine-busses"
  ],
  "/#fleet": [
    "/dc-limo-fleet",
    "/fleets"
  ],
  "/executives": [
    "/executives-deserve-better",
    "/services/private-security"
  ]
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.figma.com",
        pathname: "/api/mcp/asset/**",
      },
    ],
  },

  async redirects() {
    return [
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      ...Object.entries(byDestination).flatMap(([destination, sources]) =>
        sources.map((source) => ({ source, destination, statusCode: 301 })),
      ),
      // Keep the original legacy airport rule last, after specific redirects.
      {
        source: "/:path((?!airport-car-service(?:/|$)|api(?:/|$)|_next(?:/|$))(?!.*\\.).*airport.*)",
        destination: "/airport-car-service",
        statusCode: 301,
      },
    ];
  },
};

module.exports = nextConfig;
