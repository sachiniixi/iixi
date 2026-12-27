// Gadget Nest (iixi.in) — Google Analytics 4 loader.
// SETUP: replace the empty string below with the GA4 Measurement ID
// (looks like "G-XXXXXXXXXX") from analytics.google.com > Admin >
// Data streams > iixi.in. Until then this file loads nothing and
// sends no data. This is the ONLY place the ID needs to be entered;
// every page on the site already includes this script.
(function () {
  "use strict";
  var MEASUREMENT_ID = "G-7ZN9R0CFXK"; // GA4 Measurement ID (iixi.in)

  if (!/^G-[A-Z0-9]+$/.test(MEASUREMENT_ID)) return;
  // Respect the visitor's Do Not Track browser setting.
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return;

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID, { anonymize_ip: true });

  // Track outbound Amazon affiliate clicks so we can see which
  // reviews actually send shoppers to Amazon (event: affiliate_click).
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (/amazon\.(com|in)\//.test(href)) {
      gtag("event", "affiliate_click", {
        link_url: href,
        page_path: location.pathname,
        transport_type: "beacon"
      });
    }
  }, true);
})();
