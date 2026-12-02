export const site = {
  name: "Trigger Gap Outfitters",
  nameUpper: "TRIGGER GAP OUTFITTERS",
  tagline: "Kings River \u2022 Eureka Springs, AR",
  phone: "479-253-5444",
  phoneTel: "tel:479-253-5444",
  email: "triggergapoutfitters@gmail.com",
  address: {
    street: "190 CR 539",
    city: "Eureka Springs",
    state: "AR",
    zip: "72632",
    full: "190 CR 539, Eureka Springs, AR 72632",
    mapUrl:
      "https://maps.apple.com/?address=190+CR+539,+Eureka+Springs,+AR+72632",
    googleMapsEmbed:
      "https://www.google.com/maps?q=Trigger+Gap+Outfitters,+190+CR+539,+Eureka+Springs,+AR+72632&output=embed",
  },
  hours: {
    display: "8:00 AM \u2013 6:00 PM",
    days: "7 days a week",
    season: "April through early September",
  },
  booking: {
    // Every link to this address opens Streambook's booking pop-up on our own site
    // (popupScript, loaded once in Layout.astro). Without the script it opens in a new tab.
    url: "https://streambook.io/book/trigger-gap-outfitters?button=43a80fde-f5e3-4bf1-b950-285f7614224e",
    popupScript: "https://streambook.io/embed/v1.js",
    platform: "Streambook",
  },
  social: {
    facebook: "https://www.facebook.com/triggergapoutfitters",
    instagram: "https://www.instagram.com/triggergapoutfitters",
  },
  externalLinks: {
    usgsGauge:
      "https://waterdata.usgs.gov/monitoring-location/USGS-07050500/",
    weather: "https://weather.com/weather/today/l/USAR0183",
    agfc: "https://www.agfc.com",
  },
  seo: {
    defaultDescription:
      "Trigger Gap Outfitters offers kayak and canoe rentals, float trips, fishing, and camping on the Kings River near Eureka Springs, Arkansas.",
  },
};
