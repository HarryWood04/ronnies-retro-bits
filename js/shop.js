/**
 * ============================================================
 *  SHOP SETTINGS: this is the only block to edit to go live.
 * ============================================================
 *  1. Paste one Stripe Payment Link per product into STRIPE_LINKS.
 *  2. Paste the Web3Forms access key into WEB3FORMS_KEY.
 *  3. Set SHOP_LIVE to true.
 *  While SHOP_LIVE is false the shop stays a demo: nothing is paid and
 *  nothing is sent, and the concept banner stays on.
 */
var SHOP_LIVE = false;

/** One Payment Link (https://buy.stripe.com/...) per product. Empty = not set up. */
var STRIPE_LINKS = {
  "comcover": "",
  "comcover-lite": "",
  "comhub": "",
  "comrack": "",
  "breadbin-magnet": "",
  "bundle": "",                      // ComCover 64 + ComHub 64 pair
  "next-cover": "",
  "nexthub": "",
  "nextrack": "",
  "sd-cassette-without-case": "",    // SD Cassette, £6
  "sd-cassette-with-case": "",       // SD Cassette with clear case, £7
  "n-go-case": "",
  "microdrive": "",
  "microdrive-2": "",
  "the-tape": "",
  "rom-cartridge": "",
  "the-drive": "",
  "bundle-drive-tape": "",            // The Drive & Tape USB Duo
  "bundle-storage-trio": "",          // The Spectrum Storage Trio
  "bundle-microdrive-rom": "",        // Microdrive 2 & ROM Cart Pack
  "bundle-c64-desk": ""               // C64 Full Desk Setup
};

/** Web3Forms access key for enquiries. Empty = no form posting. */
var WEB3FORMS_KEY = "";

/** Where enquiries and the email fallback go. */
var CONTACT_EMAIL = "retroprintz@icloud.com";

/** Optional: Ronnie's Facebook Messenger link (https://m.me/...). Empty = shown as text. */
var MESSENGER_URL = "";

/**
 * Shop name, products and prices live below.
 * Prices are whole pounds unless Ronnie gives a price with pence.
 * Colour chips use stand-in swatches.
 */
var SHOP_NAME = "Ronnie's RetroPrintz";

var PRODUCTS = [
  {
    id: "comcover",
    platform: "commodore",
    image: "images/comcover-64.jpg",
    imageAlt: "ComCover 64 in classic breadbin beige, held in hand, with a rainbow badge",
    name: "ComCover 64",
    price: 37,
    summary: "Full enclosed protective cover for the C64 and the C64 Ultimate.",
    points: [
      "Translucent ribbed clear shell",
      "A colour glow through the case",
      "Free colour-matched breadbin magnet with this order"
    ],
    art: "cover",
    printed: "3D-printed",
    perk: true,
    demoUrl: "https://youtu.be/qMsf3XAQo1Y",
    colours: [
      { id: "beige", label: "Beige", swatch: "#d2bc96" },
      { id: "starlight", label: "Starlight", swatch: "#d9e6f6" },
      { id: "founders", label: "Founders", swatch: "#e2b43a" }
    ]
  },
  {
    id: "comcover-lite",
    platform: "commodore",
    image: "images/comcover-lite.jpg",
    imageAlt: "ComCover Lite 64 in a transparent finish with rainbow function keys, held in hand",
    name: "ComCover Lite",
    price: 29,
    summary: "Keyboard-only protective cover for the C64.",
    points: [
      "Covers the keys",
      "A lighter cover beside the full ComCover",
      "Free colour-matched breadbin magnet with this order"
    ],
    art: "lite",
    printed: "3D-printed",
    perk: true,
    swatch: "#efe8dc"
  },
  {
    id: "comhub",
    platform: "commodore",
    image: "images/comhub-64.jpg",
    imageAlt: "ComHub 64 USB hub styled as a 1541 disk drive, with a wooden USB stick on top",
    name: "ComHub 64 USB Hub",
    price: 32,
    summary: "Mini USB 2 hub, styled as a replica 1541 disk drive.",
    points: [
      "Retractable front cover",
      "Includes an 8GB USB drive",
      "Clear colour-coded cable",
      "Free colour-matched breadbin magnet with this order"
    ],
    art: "hub",
    printed: "3D-printed shell",
    perk: true,
    demoUrl: "https://youtu.be/dU7M2JisYmY",
    swatch: "#e6d3a4"
  },
  {
    id: "next-cover",
    platform: "next",
    image: "images/next-cover.jpg",
    imageAlt: "ZX Spectrum Next covers in white and transparent purple, with rainbow stripe detailing",
    name: "ZX Spectrum Next Cover",
    price: 30,
    summary: "A cover for all versions of the Spectrum Next.",
    points: [
      "Fits every version of the Spectrum Next"
    ],
    art: "next",
    printed: "3D-printed",
    colours: [
      { id: "black", label: "Black", swatch: "#1a1724" },
      { id: "white", label: "White", swatch: "#f4f1ea" },
      { id: "translucent-magenta", label: "Translucent Magenta", swatch: "#e889c8", translucent: true },
      { id: "solid-magenta", label: "Solid Magenta", swatch: "#c2187a" }
    ],
    review: {
      badge: "Reviewed in Next Annual 2027: 85%",
      quote: "Expensive? Perhaps, but a lot of work has gone into NextCover. It's an excellent way to protect your favourite 8-bit computer.",
      credit: "NextMagOS review, Next Annual 2027",
      image: "images/nextcover-review.jpg",
      imageAlt: "Next Annual 2027 magazine spread: NextMagOS review of NextCover by Ian Osborne, scored 85 percent"
    }
  },
  {
    id: "n-go-case",
    platform: "ngo",
    name: "N-GO Case",
    price: 40,
    postage: "UK postage included",
    summary: "A Spectrum Next-style case with a rainbow lid, in the standard Spectrum colours plus Translucent Magenta.",
    points: [
      "Styled for a Spectrum Next or N-GO setup",
      "Easy 5-piece no-screw assembly",
      "Retractable feet underside",
      "Square cover option"
    ],
    photoNote: "The photos show a purple translucent finish.",
    colours: [
      { id: "red", label: "Red", swatch: "#d62828" },
      { id: "yellow", label: "Yellow", swatch: "#f0c808" },
      { id: "green", label: "Green", swatch: "#2f9e44" },
      { id: "blue", label: "Blue", swatch: "#1d4ed8" },
      { id: "translucent-magenta", label: "Translucent Magenta", swatch: "#e889c8", translucent: true, selected: true }
    ],
    art: "next",
    printed: "3D-printed",
    image: "images/n-go-case-1.jpg",
    imageAlt: "Purple translucent N-GO Case with the keyboard fitted and the rainbow lid set in front",
    gallery: [
      { src: "images/n-go-case-1.jpg", alt: "Purple translucent N-GO Case with the keyboard fitted and the rainbow lid set in front" },
      { src: "images/n-go-case-2.jpg", alt: "Closed N-GO Case, showing the rainbow N-GO lid and side ports" },
      { src: "images/n-go-case-3.jpg", alt: "N-GO Case from the rear, showing the power switch and ports" },
      { src: "images/n-go-case-4.jpg", alt: "N-GO Case from above, rainbow lid with N-GO lettering" },
      { src: "images/n-go-case-5.jpg", alt: "N-GO Case from the side, showing joystick ports and the rainbow lid" }
    ]
  },
  {
    id: "sd-cassette",
    platform: "next",
    name: "SD Cassette",
    price: 6,
    summary: "An SD card case shaped like a cassette tape.",
    points: [
      "Shaped like a cassette",
      "Eight colours",
      "With or without a clear case"
    ],
    art: "tape",
    printed: "3D-printed",
    image: "images/sd-cassette-purple.jpg",
    imageAlt: "Purple SD Cassette, an SD card case shaped like a cassette tape",
    photoNote: "Photos show Purple, Yellow, Green and Blue.",
    options: [
      {
        id: "case",
        label: "Case",
        choices: [
          { id: "without", label: "Without case", price: 6, linkKey: "sd-cassette-without-case" },
          { id: "with", label: "With clear case", price: 7, linkKey: "sd-cassette-with-case" }
        ]
      }
    ],
    colours: [
      { id: "purple", label: "Purple", swatch: "#6b3fa0", image: "images/sd-cassette-purple.jpg", imageAlt: "Purple SD Cassette, an SD card case shaped like a cassette tape" },
      { id: "yellow", label: "Yellow", swatch: "#e6c017", image: "images/sd-cassette-yellow.jpg", imageAlt: "Yellow SD Cassette, an SD card case shaped like a cassette tape" },
      { id: "green", label: "Green", swatch: "#2f9e44", image: "images/sd-cassette-green.jpg", imageAlt: "Green SD Cassette, an SD card case shaped like a cassette tape" },
      { id: "blue", label: "Blue", swatch: "#2a6fdb", image: "images/sd-cassette-blue.jpg", imageAlt: "Blue SD Cassette with NextTape lettering, an SD card case shaped like a cassette tape" },
      { id: "red", label: "Red", swatch: "#d62828" },
      { id: "black", label: "Black", swatch: "#1a1724" },
      { id: "cyan", label: "Cyan", swatch: "#00b3e3" },
      { id: "white", label: "White", swatch: "#f4f1ea" }
    ]
  },
  {
    id: "microdrive",
    platform: "spectrum",
    image: "images/white-microdrive.jpg",
    imageAlt: "The Microdrive in white with a rainbow stripe, a USB stick inserted, and its packaging box",
    photoNote: "The photo shows the White finish.",
    name: "The Microdrive",
    price: 35,
    summary: "Microdrive-style retro USB storage.",
    points: [
      "Styled like a classic Microdrive",
      "Includes USB cable",
      "Includes 8GB USB stick with wristband",
      "Rubber feet underside, exactly like the original Microdrive"
    ],
    art: "microdrive",
    printed: "3D-printed shell",
    colours: [
      { id: "white", label: "White", swatch: "#f7f4ee" },
      { id: "black", label: "Black", swatch: "#1a1724" },
      { id: "red", label: "Red", swatch: "#d62828" },
      { id: "green", label: "Green", swatch: "#2f9e44" }
    ]
  },
  {
    id: "microdrive-2",
    platform: "spectrum",
    image: "images/microdrive-2-1.jpg",
    imageAlt: "The Microdrive 2 sitting on top of the retro display, under purple lighting",
    gallery: [
      { src: "images/microdrive-2-1.jpg", alt: "The Microdrive 2 sitting on top of the retro display, under purple lighting" },
      { src: "images/microdrive-2-2.jpg", alt: "The Microdrive 2 with its cartridge slot open, resting on Ultimate Play the Game artwork" }
    ],
    name: "The Microdrive 2",
    price: 65,
    summary: "Retro Microdrive-style device.",
    points: [
      "A separate model from The Microdrive",
      "Microdrive styling for the desk"
    ],
    art: "microdrive2",
    printed: "3D-printed shell",
    swatch: "#d8d2c8"
  },
  {
    id: "the-tape",
    platform: "spectrum",
    image: "images/the-tape-1.jpg",
    imageAlt: "The Tape, a cassette-shaped USB drive with a blue lanyard, on a black background",
    gallery: [
      { src: "images/the-tape-1.jpg", alt: "The Tape, a cassette-shaped USB drive with a blue lanyard, on a black background" },
      { src: "images/the-tape-2.jpg", alt: "The Tape with its blue lanyard laid out on a wooden table" },
      { src: "images/the-tape-3.jpg", alt: "The Tape in a brown and black finish, with a blue lanyard, on a dark surface" },
      { src: "images/the-tape-4.jpg", alt: "The Tape with a green lanyard, shown with coins for scale" },
      { src: "images/the-tape-5.jpg", alt: "The Tape lying flat with a green lanyard and coins for scale" }
    ],
    name: "The Tape",
    price: 18,
    summary: "8GB USB storage with LED activity light",
    art: "tape",
    printed: "3D-printed shell",
    swatch: "#d7ecf4"
  },
  {
    id: "rom-cartridge",
    platform: "spectrum",
    image: "images/rom-cartridge-1.jpg",
    imageAlt: "Two ROM Cartridge USB drives, one Manic Miner and one with a 32GB stick",
    gallery: [
      { src: "images/rom-cartridge-1.jpg", alt: "Two ROM Cartridge USB drives, one Manic Miner and one with a 32GB stick" },
      { src: "images/rom-cartridge-2.jpg", alt: "A ROM Cartridge USB drive from the side, with a silver USB plug" }
    ],
    name: "ROM Cartridge USB",
    price: 24,
    summary: "Cartridge-shaped 32GB USB drive.",
    points: [
      "Shaped like a ROM cartridge",
      "32GB of USB storage"
    ],
    art: "cart",
    printed: "3D-printed shell",
    swatch: "#3a2e86"
  },
  {
    id: "the-drive",
    platform: "spectrum",
    image: "images/the-drive.jpg",
    imageAlt: "The Drive, a microdrive-style USB drive with a green lanyard, resting on a ZX Spectrum keyboard",
    name: "The Drive",
    price: 15,
    summary: "8GB USB storage with LED activity light",
    art: "microdrive",
    printed: "3D-printed shell",
    swatch: "#1a1724"
  },
  {
    id: "comrack",
    platform: "commodore",
    image: "images/comrack.jpg",
    imageAlt: "The ComRack in classic Commodore beige, loaded with original C64 game cassettes",
    name: "The ComRack",
    price: 27,
    summary: "A display rack to showcase your favourite original C64 games.",
    points: [
      "For showing original C64 games",
      "Sits with the machine"
    ],
    art: "rack",
    printed: "3D-printed",
    swatch: "#cbb892"
  },
  {
    id: "breadbin-magnet",
    platform: "commodore",
    image: "images/breadbin-magnet.jpg",
    imageAlt: "Three mini Commodore 64 breadbin fridge magnets in beige, white and black",
    name: "Breadbin fridge magnet",
    price: 5,
    summary: "A breadbin fridge magnet.",
    points: [
      "Colour-matched to the ComCover or ComHub",
      "Free with every ComCover or ComHub order",
      "On its own at this price"
    ],
    art: "magnet",
    printed: "3D-printed",
    swatch: "#e7d7b6"
  },
{
    id: "comrack-expansion",
    platform: "commodore",
    comingSoon: true,
    name: "ComRack Expansion",
    summary: "Extra capacity for the ComRack.",
    points: ["Adds space for more tapes and accessories"],
    art: "rack",
    printed: "3D-printed"
  },
  {
    id: "specrack",
    platform: "spectrum",
    comingSoon: true,
    name: "SpecRack",
    summary: "A display rack for a ZX Spectrum setup.",
    points: ["For showing original Spectrum games", "Sits with the machine"],
    art: "rack",
    printed: "3D-printed",
    image: "images/specrack.jpg",
    imageAlt: "A white SpecRack loaded with classic ZX Spectrum game cassettes, including Ant Attack and Jet Set Willy"
  },
  {
    id: "specrack-expansion",
    platform: "spectrum",
    comingSoon: true,
    name: "SpecRack Expansion",
    summary: "Extra capacity for the SpecRack.",
    points: ["Adds space for more tapes and accessories"],
    art: "rack",
    printed: "3D-printed"
  },
  {
    id: "nexthub",
    platform: "next",
    name: "NextHub",
    price: 33.5,
    postage: "UK postage included",
    summary: "A hub accessory for the ZX Spectrum Next.",
    points: [
      "Styled to match the Spectrum Next",
      "Front facing spring loaded robust SD slot",
      "Retractable feet underside",
      "Extendable cable"
    ],
    art: "hub",
    printed: "3D-printed",
    image: "images/nexthub.jpg",
    imageAlt: "The NextHub in purple with rainbow stripes",
    photoNote: "The photo shows one colour.",
    colours: [
      { id: "black", label: "Black", swatch: "#1a1724" },
      { id: "white", label: "White", swatch: "#f4f1ea" },
      { id: "solid-magenta", label: "Solid Magenta", swatch: "#c2187a" },
      { id: "translucent-magenta", label: "Translucent Magenta", swatch: "#e889c8", translucent: true, selected: true }
    ]
  },
  {
    id: "nextrack",
    platform: "next",
    name: "NextRack",
    price: 27,
    postage: "UK postage included",
    summary: "A rack to organise and display a Spectrum Next setup.",
    points: [
      "Holds ZX Spectrum Next game cassettes",
      "Sits with the machine",
      "Retractable lower foot"
    ],
    art: "rack",
    printed: "3D-printed",
    image: "images/nextrack.jpg",
    imageAlt: "A black NextRack loaded with ZX Spectrum Next game cassettes",
    photoNote: "The photo shows the Black finish.",
    colours: [
      { id: "black", label: "Black", swatch: "#1a1724" },
      { id: "solid-magenta", label: "Solid Magenta", swatch: "#c2187a" },
      { id: "translucent-magenta", label: "Translucent Magenta", swatch: "#e889c8", translucent: true }
    ]
  },
  {
    id: "nextrack-expansion",
    platform: "next",
    comingSoon: true,
    name: "NextRack Expansion",
    summary: "Extra capacity for the NextRack.",
    points: ["Adds cassette storage below the rack"],
    art: "rack",
    printed: "3D-printed",
    image: "images/nextrack-expansion.jpg",
    imageAlt: "NextRack expansion modules with cassette storage beneath a loaded rack"
  },
  {
    id: "nextbox",
    platform: "next",
    comingSoon: true,
    name: "NextBox",
    summary: "A storage and transport box for the Spectrum Next and its accessories.",
    points: ["Fits the machine and its accessories", "Rainbow detailing"],
    art: "cart",
    printed: "3D-printed",
    image: "images/nextbox.jpg",
    imageAlt: "A black NextBox storage box with rainbow detailing, beside a clear cassette case"
  }
];

var FEATURED_BUNDLE = {
  title: "Cover and hub",
  productIds: ["comcover", "comhub"],
  blurb: "ComCover 64 and the ComHub 64, often chosen together."
};

/** Discounted bundles shown in "Bought together & save". Prices are whole pounds. */
var BUNDLES = [
  { id: "bundle-drive-tape", title: "The Drive & Tape USB Duo", productIds: ["the-drive", "the-tape"], price: 29 },
  { id: "bundle-storage-trio", title: "The Spectrum Storage Trio", productIds: ["the-drive", "the-tape", "rom-cartridge"], price: 50 },
  { id: "bundle-microdrive-rom", title: "Microdrive 2 & ROM Cart Pack", productIds: ["microdrive-2", "rom-cartridge"], price: 80 },
  { id: "bundle-c64-desk", title: "C64 Full Desk Setup", productIds: ["comcover", "comhub", "comrack"], price: 85 }
];

(function () {
  "use strict";

  function isLive() { return SHOP_LIVE === true; }

  function safeUrl(value) {
    return typeof value === "string" && /^https:\/\/[^\s]+$/.test(value) ? value : "";
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function pounds(amount) {
    var n = Number(amount);
    return "£" + (Math.round(n) === n ? String(n) : n.toFixed(2));
  }

  /* ---------- shared bits, run on every page ---------- */
  function fillShared() {
    document.querySelectorAll("[data-shop-name]").forEach(function (el) {
      el.textContent = SHOP_NAME;
    });
    document.querySelectorAll("[data-contact-email]").forEach(function (el) {
      el.textContent = CONTACT_EMAIL;
      el.setAttribute("href", "mailto:" + CONTACT_EMAIL);
    });
    var messenger = safeUrl(MESSENGER_URL);
    document.querySelectorAll("[data-messenger]").forEach(function (el) {
      if (messenger) {
        el.innerHTML = '<a href="' + esc(messenger) + '" target="_blank" rel="noopener noreferrer">Facebook Messenger<span class="vh"> (opens in a new tab)</span></a>';
      }
    });
    var live = isLive();
    document.querySelectorAll(".concept, [data-demo-only]").forEach(function (el) { el.hidden = live; });
    document.querySelectorAll("[data-live-only]").forEach(function (el) { el.hidden = !live; });
  }

  fillShared();

  var catalogueRoot = document.getElementById("catalogue-root");
  if (!catalogueRoot) return; // static pages stop here

  document.title = SHOP_NAME;

  var buyDialog = document.getElementById("buy-dialog");
  var messageDialog = document.getElementById("message-dialog");
  var lightboxDialog = document.getElementById("lightbox-dialog");
  var buyTitle = document.getElementById("buy-title");
  var buyDetail = document.getElementById("buy-detail");
  var buyLiveNote = document.getElementById("buy-live-note");
  var buyForm = document.getElementById("buy-form");
  var buyResult = document.getElementById("buy-result");
  var buyResultTitle = document.getElementById("buy-result-title");
  var buyResultText = document.getElementById("buy-result-text");
  var buyCheckout = document.getElementById("buy-checkout");
  var messageContext = document.getElementById("message-context");
  var messageForm = document.getElementById("message-form");
  var messageResult = document.getElementById("message-result");
  var resultTitle = document.getElementById("result-title");
  var resultText = document.getElementById("result-text");
  var resultMailto = document.getElementById("result-mailto");
  var messageMailto = document.getElementById("message-mailto");
  var submitButton = document.getElementById("message-submit");
  var lastFocus = null;
  var aboutId = "general";
  var currentBuy = null;

  function safeHex(value) {
    return /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#d2bc96";
  }

  function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i += 1) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function bundleItems() {
    return FEATURED_BUNDLE.productIds.map(findProduct).filter(Boolean);
  }

  function bundleTotal() {
    return bundleItems().reduce(function (sum, item) { return sum + item.price; }, 0);
  }

  function svg(inner) {
    return '<svg viewBox="0 0 320 180" aria-hidden="true" focusable="false">' + inner + "</svg>";
  }

  function artMarkup(kind) {
    if (kind === "cover") {
      return svg(
        '<ellipse cx="160" cy="154" rx="110" ry="10" fill="var(--swatch)"/>' +
        '<rect x="54" y="62" width="212" height="84" rx="18" fill="#e7d7b6" stroke="#1c1630" stroke-width="3"/>' +
        '<rect x="76" y="84" width="168" height="44" rx="4" fill="#241c4e"/>' +
        '<g fill="#f6f0e4">' +
        '<rect x="88" y="94" width="16" height="10"/><rect x="110" y="94" width="16" height="10"/>' +
        '<rect x="132" y="94" width="16" height="10"/><rect x="154" y="94" width="16" height="10"/>' +
        '<rect x="176" y="94" width="16" height="10"/><rect x="198" y="94" width="28" height="10"/>' +
        '<rect x="88" y="110" width="16" height="8"/><rect x="110" y="110" width="116" height="8"/>' +
        "</g>" +
        '<rect x="42" y="34" width="236" height="42" rx="10" fill="var(--swatch)" fill-opacity="0.55" stroke="#1c1630" stroke-width="3"/>' +
        '<g stroke="#1c1630" stroke-width="2" opacity="0.4">' +
        '<path d="M66 34v42M90 34v42M114 34v42M138 34v42M162 34v42M186 34v42M210 34v42M234 34v42M258 34v42"/>' +
        "</g>"
      );
    }
    if (kind === "lite") {
      return svg(
        '<rect x="28" y="86" width="264" height="52" rx="8" fill="#e7d7b6" stroke="#1c1630" stroke-width="3"/>' +
        '<g fill="#241c4e">' +
        '<rect x="44" y="98" width="18" height="12"/><rect x="68" y="98" width="18" height="12"/>' +
        '<rect x="92" y="98" width="18" height="12"/><rect x="116" y="98" width="18" height="12"/>' +
        '<rect x="140" y="98" width="18" height="12"/><rect x="164" y="98" width="18" height="12"/>' +
        '<rect x="188" y="98" width="18" height="12"/><rect x="212" y="98" width="18" height="12"/>' +
        '<rect x="236" y="98" width="40" height="12"/>' +
        '<rect x="44" y="116" width="18" height="10"/><rect x="68" y="116" width="160" height="10"/>' +
        "</g>" +
        '<rect x="28" y="58" width="264" height="32" rx="8" fill="var(--swatch)" fill-opacity="0.7" stroke="#1c1630" stroke-width="3"/>' +
        '<g stroke="#1c1630" stroke-width="2" opacity="0.35">' +
        '<path d="M52 58v32M80 58v32M108 58v32M136 58v32M164 58v32M192 58v32M220 58v32M248 58v32"/>' +
        "</g>"
      );
    }
    if (kind === "hub") {
      return svg(
        '<rect x="24" y="36" width="188" height="112" rx="6" fill="#e8d7ae" stroke="#1c1630" stroke-width="3"/>' +
        '<rect x="24" y="36" width="188" height="26" fill="#d8c496" stroke="#1c1630" stroke-width="3"/>' +
        '<text x="36" y="54" fill="#1c1630" font-size="13" font-family="Cascadia Mono, monospace">COMHUB</text>' +
        '<text x="158" y="54" fill="#1c1630" font-size="13" font-family="Cascadia Mono, monospace">1541</text>' +
        '<rect x="40" y="74" width="156" height="34" fill="#1c1630"/>' +
        '<rect x="48" y="80" width="140" height="5" fill="#d70000"/>' +
        '<rect x="48" y="87" width="140" height="5" fill="#d7d700"/>' +
        '<rect x="48" y="94" width="140" height="5" fill="#00a040"/>' +
        '<rect x="48" y="101" width="140" height="5" fill="#00b4cc"/>' +
        '<path d="M92 108 h72 l8 20 h-88 z" fill="#241c4e" stroke="#1c1630" stroke-width="3"/>' +
        '<circle cx="48" cy="124" r="5" fill="#d70000" stroke="#1c1630" stroke-width="2"/>' +
        '<path d="M212 96 H286" stroke="#e7eef6" stroke-width="8"/>' +
        '<rect x="226" y="88" width="8" height="16" fill="#d70000"/>' +
        '<rect x="244" y="88" width="8" height="16" fill="#00a040"/>' +
        '<rect x="262" y="88" width="8" height="16" fill="#2424c0"/>' +
        '<rect x="286" y="84" width="22" height="24" fill="#f7f4ee" stroke="#1c1630" stroke-width="2"/>'
      );
    }
    if (kind === "next") {
      return svg(
        '<path d="M36 128 h248 l-18-70 H62 z" fill="var(--swatch)" stroke="#1c1630" stroke-width="3"/>' +
        '<rect x="78" y="78" width="164" height="34" fill="#241c4e" stroke="#1c1630" stroke-width="2"/>' +
        '<g fill="#f6f0e4">' +
        '<rect x="88" y="86" width="14" height="8"/><rect x="106" y="86" width="14" height="8"/>' +
        '<rect x="124" y="86" width="14" height="8"/><rect x="142" y="86" width="14" height="8"/>' +
        '<rect x="160" y="86" width="14" height="8"/><rect x="178" y="86" width="14" height="8"/>' +
        '<rect x="196" y="86" width="28" height="8"/>' +
        '<rect x="88" y="98" width="136" height="6"/>' +
        "</g>" +
        '<rect x="70" y="118" width="36" height="6" fill="#d70000"/>' +
        '<rect x="106" y="118" width="36" height="6" fill="#d7d700"/>' +
        '<rect x="142" y="118" width="36" height="6" fill="#00a040"/>' +
        '<rect x="178" y="118" width="36" height="6" fill="#00b4cc"/>' +
        '<rect x="214" y="118" width="36" height="6" fill="#2424c0"/>'
      );
    }
    if (kind === "microdrive") {
      return svg(
        '<rect x="36" y="62" width="214" height="62" rx="4" fill="#f7f4ee" stroke="#1c1630" stroke-width="3"/>' +
        '<rect x="36" y="62" width="18" height="62" fill="#d70000"/>' +
        '<rect x="74" y="76" width="128" height="34" fill="#efe4d0" stroke="#1c1630" stroke-width="2"/>' +
        '<rect x="250" y="74" width="34" height="38" fill="#1c1630"/>' +
        '<g fill="#d7d700">' +
        '<rect x="256" y="80" width="6" height="26"/><rect x="266" y="80" width="6" height="26"/>' +
        '<rect x="276" y="80" width="6" height="26"/>' +
        "</g>"
      );
    }
    if (kind === "microdrive2") {
      return svg(
        '<rect x="40" y="46" width="200" height="92" rx="4" fill="#f3efe8" stroke="#1c1630" stroke-width="3"/>' +
        '<rect x="40" y="46" width="16" height="92" fill="#1c1630"/>' +
        '<rect x="44" y="46" width="6" height="92" fill="#d70000"/>' +
        '<rect x="72" y="60" width="122" height="24" fill="#241c4e"/>' +
        '<rect x="72" y="92" width="122" height="24" fill="#efe4d0" stroke="#1c1630" stroke-width="2"/>' +
        '<rect x="240" y="70" width="40" height="44" fill="#1c1630"/>' +
        '<g fill="#f6f0e4">' +
        '<rect x="248" y="78" width="6" height="28"/><rect x="258" y="78" width="6" height="28"/>' +
        '<rect x="268" y="78" width="6" height="28"/>' +
        "</g>"
      );
    }
    if (kind === "tape") {
      return svg(
        '<rect x="48" y="46" width="224" height="96" rx="10" fill="#f4efe6" stroke="#1c1630" stroke-width="3"/>' +
        '<circle cx="70" cy="64" r="4" fill="#1c1630"/><circle cx="250" cy="64" r="4" fill="#1c1630"/>' +
        '<circle cx="70" cy="124" r="4" fill="#1c1630"/><circle cx="250" cy="124" r="4" fill="#1c1630"/>' +
        '<rect x="78" y="62" width="164" height="48" fill="#d7ecf4" stroke="#1c1630" stroke-width="2"/>' +
        '<circle cx="124" cy="86" r="16" fill="none" stroke="#1c1630" stroke-width="3"/>' +
        '<circle cx="196" cy="86" r="16" fill="none" stroke="#1c1630" stroke-width="3"/>' +
        '<circle cx="124" cy="86" r="4" fill="#1c1630"/><circle cx="196" cy="86" r="4" fill="#1c1630"/>' +
        '<path d="M140 86 h40" stroke="#1c1630" stroke-width="2"/>' +
        '<rect x="108" y="116" width="104" height="16" fill="#241c4e"/>' +
        '<text x="138" y="128" fill="#f6f0e4" font-size="12" font-family="Cascadia Mono, monospace">8GB</text>'
      );
    }
    if (kind === "cart") {
      return svg(
        '<rect x="104" y="24" width="112" height="104" rx="6" fill="#f4efe6" stroke="#1c1630" stroke-width="3"/>' +
        '<rect x="116" y="36" width="88" height="40" fill="var(--swatch)"/>' +
        '<text x="132" y="61" fill="#f6f0e4" font-size="14" font-family="Cascadia Mono, monospace">32GB</text>' +
        '<g fill="#d7d700" stroke="#1c1630" stroke-width="1">' +
        '<rect x="118" y="128" width="8" height="24"/><rect x="130" y="128" width="8" height="24"/>' +
        '<rect x="142" y="128" width="8" height="24"/><rect x="154" y="128" width="8" height="24"/>' +
        '<rect x="166" y="128" width="8" height="24"/><rect x="178" y="128" width="8" height="24"/>' +
        '<rect x="190" y="128" width="8" height="24"/>' +
        "</g>" +
        '<rect x="116" y="116" width="88" height="12" fill="#1c1630"/>'
      );
    }
    if (kind === "rack") {
      return svg(
        '<rect x="78" y="40" width="10" height="110" fill="#1c1630"/>' +
        '<rect x="232" y="40" width="10" height="110" fill="#1c1630"/>' +
        '<rect x="78" y="78" width="164" height="8" fill="#1c1630"/>' +
        '<rect x="78" y="142" width="164" height="8" fill="#1c1630"/>' +
        '<rect x="100" y="40" width="16" height="38" fill="#241c4e" stroke="#1c1630"/>' +
        '<rect x="120" y="28" width="16" height="50" fill="#d70000" stroke="#1c1630"/>' +
        '<rect x="140" y="46" width="16" height="32" fill="#00a040" stroke="#1c1630"/>' +
        '<rect x="160" y="34" width="16" height="44" fill="#d7d700" stroke="#1c1630"/>' +
        '<rect x="180" y="42" width="16" height="36" fill="#2424c0" stroke="#1c1630"/>' +
        '<rect x="200" y="30" width="16" height="48" fill="#c800a0" stroke="#1c1630"/>' +
        '<rect x="104" y="96" width="22" height="46" fill="#e7d7b6" stroke="#1c1630"/>' +
        '<rect x="132" y="102" width="22" height="40" fill="#d2bc96" stroke="#1c1630"/>' +
        '<rect x="160" y="92" width="22" height="50" fill="#f4f1ea" stroke="#1c1630"/>' +
        '<rect x="188" y="100" width="22" height="42" fill="#5c2d86" stroke="#1c1630"/>'
      );
    }
    return svg(
      '<rect x="96" y="28" width="128" height="108" rx="8" fill="#ece7df" stroke="#1c1630" stroke-width="3"/>' +
      '<rect x="114" y="46" width="92" height="52" rx="12" fill="var(--swatch)" stroke="#1c1630" stroke-width="3"/>' +
      '<rect x="128" y="60" width="64" height="22" rx="3" fill="#241c4e"/>' +
      '<path d="M132 132 v-16 a28 28 0 0 1 56 0 v16 h-14 v-16 a14 14 0 0 0 -28 0 v16 z" fill="#d70000" stroke="#1c1630" stroke-width="3"/>'
    );
  }

  function colourControls(product) {
    if (!product.colours || !product.colours.length) return "";
    var selectedId = null;
    product.colours.forEach(function (colour) {
      if (colour.selected) selectedId = colour.id;
    });
    if (!selectedId && product.colours[0]) selectedId = product.colours[0].id;
    var selectedLabel = "";
    var buttons = product.colours.map(function (colour) {
      var hex = safeHex(colour.swatch);
      var on = colour.id === selectedId;
      if (on) selectedLabel = colour.label;
      return (
        '<button type="button" class="chip" data-colour data-colour-id="' + esc(colour.id) + '" data-label="' + esc(colour.label) +
        '" data-swatch="' + hex + '"' +
        (colour.image ? ' data-image="' + esc(colour.image) + '" data-image-alt="' + esc(colour.imageAlt || colour.label) + '"' : "") +
        ' aria-pressed="' + (on ? "true" : "false") + '">' +
        '<span class="dot' + (colour.translucent ? " translucent" : "") + '" style="background:' + hex + '" aria-hidden="true"></span>' +
        esc(colour.label) + "</button>"
      );
    }).join("");
    return (
      '<div class="chips" role="group" aria-label="Colour for ' + esc(product.name) + '">' + buttons + "</div>" +
      '<p class="picked" aria-live="polite">Selected colour: <span data-picked>' + esc(selectedLabel || product.colours[0].label) + "</span></p>"
    );
  }

  /** One option group per product (for example the SD Cassette case). */
  function optionControls(product) {
    var group = (product.options || [])[0];
    if (!group) return "";
    var buttons = group.choices.map(function (choice, index) {
      return (
        '<button type="button" class="chip" data-option="' + esc(group.id) + '" data-choice="' + esc(choice.id) +
        '" data-label="' + esc(choice.label) + '" data-price="' + esc(choice.price) +
        '" aria-pressed="' + (index === 0 ? "true" : "false") + '">' +
        esc(choice.label) + " · " + pounds(choice.price) + "</button>"
      );
    }).join("");
    return (
      '<p class="option-label">' + esc(group.label) + "</p>" +
      '<div class="chips options" role="group" aria-label="' + esc(group.label) + " option for " + esc(product.name) + '">' + buttons + "</div>"
    );
  }

  function productImage(product) {
    if (product.image) return { src: product.image, alt: product.imageAlt || product.name };
    return null;
  }

  function mediaMarkup(product) {
    var photo = productImage(product);
    var gallery = (product.gallery || []).filter(function (item) { return item && item.src; });
    if (!photo && gallery.length) {
      photo = { src: gallery[0].src, alt: gallery[0].alt || product.name };
    }
    if (!photo) {
      return '<div class="art">' + artMarkup(product.art) + "</div>";
    }
    var main =
      '<button type="button" class="photo photo-zoom" data-photo-open="' + esc(product.id) + '" aria-label="Enlarge photo of ' + esc(product.name) + '">' +
      '<img src="' + esc(photo.src) + '" alt="' + esc(photo.alt) + '" width="1000" height="750" loading="lazy" decoding="async" data-main-photo>' +
      '<span class="zoom-hint" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>Enlarge</span>' +
      "</button>";
    if (gallery.length > 1) {
      var thumbs = gallery.map(function (item, index) {
        return (
          '<button type="button" class="thumb" data-gallery-src="' + esc(item.src) +
          '" data-gallery-alt="' + esc(item.alt || product.name) +
          '" aria-pressed="' + (index === 0 ? "true" : "false") + '" aria-label="Photo ' + (index + 1) + " of " + gallery.length + '">' +
          '<img src="' + esc(item.src) + '" alt="" width="160" height="120" loading="lazy" decoding="async">' +
          "</button>"
        );
      }).join("");
      return '<div class="gallery">' + main + '<div class="thumbs" role="group" aria-label="More photos of ' + esc(product.name) + '">' + thumbs + "</div></div>";
    }
    return main;
  }

  function renderProduct(product) {
    var colours = product.colours || [];
    var selectedColourObj = null;
    colours.forEach(function (colour) { if (colour.selected) selectedColourObj = colour; });
    var swatch = (selectedColourObj || colours[0] || {}).swatch || product.swatch || "#d2bc96";
    var soon = !!product.comingSoon;
    var badges = '<div class="badge-row">' +
      (soon ? '<span class="badge perk">Coming soon</span>' : "") +
      (product.printed ? '<span class="badge">' + esc(product.printed) + "</span>" : "") +
      (product.perk ? '<span class="badge perk">Free magnet</span>' : "") +
      (product.review ? '<span class="badge review">' + esc(product.review.badge) + "</span>" : "") +
      "</div>";
    var demo = product.demoUrl
      ? '<p><a class="demo-link" href="' + esc(product.demoUrl) + '" target="_blank" rel="noopener noreferrer">Watch the demo<span class="vh"> (opens YouTube in a new tab)</span></a></p>'
      : "";
    var points = (product.points || []).map(function (point) {
      return "<li>" + esc(point) + "</li>";
    }).join("");
    var price = "";
    if (!soon && product.price != null) {
      price = '<p class="price" data-price-display>' + pounds(product.price) + "</p>" +
        (product.postage ? '<p class="postage">' + esc(product.postage) + "</p>" : "");
    }
    var review = "";
    if (product.review) {
      review =
        '<blockquote class="verdict"><p>' + esc(product.review.quote) + "</p>" +
        '<p class="credit">' + esc(product.review.credit) + "</p></blockquote>" +
        (product.review.image
          ? '<p><button type="button" class="text-link" data-lightbox="' + esc(product.review.image) +
            '" data-lightbox-alt="' + esc(product.review.imageAlt || product.review.credit) +
            '" data-lightbox-caption="' + esc(product.review.credit) + '">See the review spread</button></p>'
          : "");
    }
    var actions = soon
      ? '<div class="actions soon-actions">' +
        '<button type="button" class="btn ghost" data-message="' + esc(product.id) + '">Message us</button>' +
        "</div>"
      : '<div class="actions">' +
        '<button type="button" class="btn primary" data-buy="' + esc(product.id) + '">Buy now</button>' +
        '<button type="button" class="btn ghost" data-message="' + esc(product.id) + '">Message us</button>' +
        "</div>";
    return (
      '<article class="card' + (soon ? " soon" : "") + '" id="product-' + esc(product.id) + '" data-product="' + esc(product.id) + '" style="--swatch:' + safeHex(swatch) + '">' +
      mediaMarkup(product) +
      '<div class="card-body">' +
      badges +
      "<h3>" + esc(product.name) + "</h3>" +
      price +
      '<p class="summary">' + esc(product.summary) + "</p>" +
      (points ? '<ul class="ticks">' + points + "</ul>" : "") +
      optionControls(product) +
      colourControls(product) +
      (product.photoNote ? '<p class="photo-note">' + esc(product.photoNote) + "</p>" : "") +
      review +
      demo +
      actions +
      "</div></article>"
    );
  }

  /* ---------- reading what a shopper has picked on a card ---------- */
  function cardOf(id) {
    return document.querySelector('[data-product="' + id + '"]');
  }

  function selectedColourObj(id) {
    var card = cardOf(id);
    var product = findProduct(id);
    if (!card || !product) return null;
    var pressed = card.querySelector('[data-colour][aria-pressed="true"]');
    if (!pressed) return null;
    var colourId = pressed.getAttribute("data-colour-id");
    var list = product.colours || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === colourId) return list[i];
    }
    return null;
  }

  function selectedColour(id) {
    var colour = selectedColourObj(id);
    return colour ? colour.label : "";
  }

  function selectedChoice(id) {
    var card = cardOf(id);
    var product = findProduct(id);
    if (!card || !product || !product.options || !product.options[0]) return null;
    var pressed = card.querySelector('[data-option][aria-pressed="true"]');
    if (!pressed) return null;
    var choices = product.options[0].choices;
    for (var i = 0; i < choices.length; i += 1) {
      if (choices[i].id === pressed.getAttribute("data-choice")) return choices[i];
    }
    return null;
  }

  function renderHero() {
    var preferred = ["n-go-case", "next-cover", "comcover"];
    var product = null;
    for (var i = 0; i < preferred.length; i += 1) {
      var candidate = findProduct(preferred[i]);
      if (candidate && candidate.image) {
        product = candidate;
        break;
      }
    }
    var slot = document.getElementById("hero-sketch");
    if (!product || !slot) return;
    slot.innerHTML =
      '<img src="' + esc(product.image) + '" alt="' + esc(product.imageAlt || product.name) + '" width="1000" height="757">';
    var caption = document.getElementById("hero-caption");
    if (caption) caption.textContent = product.name + ", as it appears in the catalogue.";
  }

  var RANGES = [
    {
      id: "next", title: "Spectrum Next Accessories", htmlId: "spectrum-next",
      intro: "Covers, a hub, racks, SD cassettes and a storage box made to sit with the ZX Spectrum Next.",
      note: "Disclaimer - these accessories are not in any way commissioned or associated with the SpecNext team or branding, and it is a completely independent retro fan based project.",
      logo: { src: "images/sinclair-next-logo.jpg", alt: "Sinclair ZX Spectrum Next", width: 258, height: 65 }
    },
    {
      id: "ngo", title: "N-GO", htmlId: "n-go",
      intro: "The N-GO Case, in the standard Spectrum colours plus Translucent Magenta. UK postage is included."
    },
    {
      id: "spectrum", title: "ZX Spectrum",
      intro: "Microdrive-style storage, cassette and cartridge USB bits, and racks for the classic Spectrum.",
      logo: { src: "images/sinclair-spectrum-logo.jpg", alt: "Sinclair ZX Spectrum", width: 312, height: 117 }
    },
    {
      id: "commodore", title: "Commodore",
      intro: "Covers, a hub, a tape rack and magnets for the C64 and the C64 Ultimate."
    }
  ];

  function renderCatalogue() {
    catalogueRoot.innerHTML = RANGES.map(function (range) {
      var items = PRODUCTS.filter(function (product) { return product.platform === range.id; });
      if (!items.length) return "";
      var sectionId = range.htmlId || range.id;
      var grid = items.map(renderProduct).join("");
      var bundle = range.id === "commodore" ? '<article class="panel examples" id="bundle-slot" aria-labelledby="bundle-title"></article>' : "";
      var logo = range.logo
        ? '<img class="range-logo" src="' + esc(range.logo.src) + '" alt="' + esc(range.logo.alt) + '" width="' + range.logo.width + '" height="' + range.logo.height + '" loading="lazy" decoding="async">'
        : "";
      return (
        '<section class="range-block" id="' + esc(sectionId) + '" aria-labelledby="' + esc(sectionId) + '-title">' +
        logo +
        '<h3 class="range-title" id="' + esc(sectionId) + '-title">' + esc(range.title) + "</h3>" +
        '<p class="section-intro">' + esc(range.intro) + "</p>" +
        (range.note ? '<p class="section-intro range-note">' + esc(range.note) + "</p>" : "") +
        '<div class="grid">' + grid + "</div>" +
        bundle +
        "</section>"
      );
    }).join("");
  }

  function findBundle(id) {
    for (var i = 0; i < BUNDLES.length; i += 1) {
      if (BUNDLES[i].id === id) return BUNDLES[i];
    }
    return null;
  }

  function bundleParts(bundle) {
    return bundle.productIds.map(findProduct).filter(Boolean);
  }

  function bundleRrp(bundle) {
    return bundleParts(bundle).reduce(function (sum, item) { return sum + Number(item.price || 0); }, 0);
  }

  function joinNames(items) {
    var names = items.map(function (item) { return item.name; });
    if (names.length < 2) return names.join("");
    return names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
  }

  function renderBundles() {
    var root = document.getElementById("bundles-root");
    if (!root) return;
    root.innerHTML = BUNDLES.map(function (bundle) {
      var items = bundleParts(bundle);
      if (items.length < 2) return "";
      var rrp = bundleRrp(bundle);
      var save = rrp - bundle.price;
      var pics = items.filter(function (item) { return item.image; }).map(function (item) {
        return '<img src="' + esc(item.image) + '" alt="' + esc(item.name) + '" loading="lazy" decoding="async">';
      }).join("");
      return (
        '<article class="panel bundle-card" data-bundle="' + esc(bundle.id) + '">' +
        (pics ? '<div class="bundle-pics" aria-hidden="true">' + pics + "</div>" : "") +
        '<div class="bundle-head"><h3>' + esc(bundle.title) + "</h3>" +
        (save > 0 ? '<span class="badge save">Save ' + pounds(save) + "</span>" : "") + "</div>" +
        '<ul class="bundle-list">' +
        items.map(function (item) {
          return '<li><a href="#product-' + esc(item.id) + '">' + esc(item.name) + "</a><span>" + pounds(item.price) + "</span></li>";
        }).join("") +
        "</ul>" +
        '<p class="bundle-price">' +
        (save > 0 ? '<s class="rrp"><span class="vh">Bought separately: </span>' + pounds(rrp) + "</s> " : "") +
        '<span class="price">' + pounds(bundle.price) + "</span></p>" +
        '<div class="actions">' +
        '<button type="button" class="btn primary" data-buy="' + esc(bundle.id) + '">Buy now<span class="vh">: ' + esc(bundle.title) + "</span></button>" +
        '<button type="button" class="btn ghost" data-message="' + esc(bundle.id) + '">Message us<span class="vh"> about ' + esc(bundle.title) + "</span></button>" +
        "</div></article>"
      );
    }).join("");
  }

  function renderBundle() {
    var slot = document.getElementById("bundle-slot");
    var items = bundleItems();
    if (!slot || items.length < 2) return;
    slot.innerHTML =
      '<h3 id="bundle-title">Often bought together</h3>' +
      "<p>" + esc(FEATURED_BUNDLE.blurb) + "</p>" +
      "<p><strong>" + esc(FEATURED_BUNDLE.title) + "</strong></p>" +
      '<ul class="bundle-list">' +
      items.map(function (item) {
        return '<li><a href="#product-' + esc(item.id) + '">' + esc(item.name) + "</a><span>" + pounds(item.price) + "</span></li>";
      }).join("") +
      "</ul>" +
      '<p class="price">' + pounds(bundleTotal()) + "</p>" +
      '<div class="actions">' +
      '<button type="button" class="btn primary" data-buy="bundle">Buy now</button>' +
      '<button type="button" class="btn ghost" data-message="bundle">Message us</button>' +
      "</div>";
  }

  /* ---------- Buy now ---------- */
  function setBuyThumb(id) {
    var thumb = document.getElementById("buy-thumb");
    if (!thumb) return;
    var product = null;
    var src = "";
    var alt = "";
    if (id === "bundle") {
      product = bundleItems().filter(function (item) { return item.image; })[0] || null;
    } else if (findBundle(id)) {
      product = bundleParts(findBundle(id)).filter(function (item) { return item.image; })[0] || null;
    } else {
      product = findProduct(id);
    }
    if (product) {
      src = product.image;
      alt = product.imageAlt || product.name;
      var colour = id === "bundle" ? null : selectedColourObj(id);
      if (colour && colour.image) {
        src = colour.image;
        alt = colour.imageAlt || alt;
      }
    }
    if (src) {
      thumb.src = src;
      thumb.alt = alt;
      thumb.hidden = false;
    } else {
      thumb.removeAttribute("src");
      thumb.alt = "";
      thumb.hidden = true;
    }
  }

  function rememberFocus() {
    var active = document.activeElement;
    if (active && active.closest && active.closest("dialog")) return;
    lastFocus = active;
  }

  function slug(value) {
    return String(value).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 190);
  }

  /** Stripe's client_reference_id allows letters, numbers, dashes and underscores only. */
  function withReference(link, reference) {
    return link + (link.indexOf("?") === -1 ? "?" : "&") + "client_reference_id=" + encodeURIComponent(reference);
  }

  function openBuy(id) {
    var link = "";
    var reference = "";
    var hasColours = false;
    aboutId = id || "general";
    if (id === "bundle") {
      var items = bundleItems();
      buyTitle.textContent = FEATURED_BUNDLE.title;
      buyDetail.textContent = items.map(function (item) {
        return item.name + ", " + pounds(item.price);
      }).join(", and ") + ". Total " + pounds(bundleTotal()) + ".";
      link = safeUrl(STRIPE_LINKS.bundle);
      reference = "bundle";
      hasColours = items.some(function (item) { return item.colours && item.colours.length; });
    } else if (findBundle(id)) {
      var deal = findBundle(id);
      var dealItems = bundleParts(deal);
      var dealSave = bundleRrp(deal) - deal.price;
      buyTitle.textContent = deal.title;
      buyDetail.textContent = joinNames(dealItems) + ". Bought separately " + pounds(bundleRrp(deal)) +
        ". Bundle price " + pounds(deal.price) + (dealSave > 0 ? ", saving " + pounds(dealSave) : "") + ".";
      link = safeUrl(STRIPE_LINKS[id]);
      reference = id;
      hasColours = dealItems.some(function (item) { return item.colours && item.colours.length; });
    } else {
      var product = findProduct(id);
      if (!product || product.comingSoon) return;
      var colour = selectedColourObj(id);
      var choice = selectedChoice(id);
      var price = choice ? choice.price : product.price;
      var parts = [];
      if (colour) parts.push("Colour: " + colour.label + ".");
      if (choice) parts.push(choice.label + ".");
      parts.push("Price: " + pounds(price) + (product.postage ? ", " + product.postage.toLowerCase() : "") + ".");
      buyTitle.textContent = product.name;
      buyDetail.textContent = parts.join(" ");
      link = safeUrl(STRIPE_LINKS[choice ? choice.linkKey : id]);
      reference = slug([id, colour && colour.id, choice && choice.id].filter(Boolean).join("-"));
      hasColours = !!colour;
    }
    currentBuy = { link: link, reference: reference };
    if (buyLiveNote) {
      var showLive = isLive() && !!link;
      buyLiveNote.hidden = !showLive;
      buyLiveNote.textContent = hasColours
        ? "Payment is taken by Stripe on the next page. You will pick or confirm your colour at checkout."
        : "Payment is taken by Stripe on the next page.";
    }
    setBuyThumb(id);
    resetBuyForm();
    rememberFocus();
    buyDialog.showModal();
  }

  function resetBuyForm() {
    if (buyForm) buyForm.hidden = false;
    if (buyResult) buyResult.hidden = true;
  }

  function showBuyResult(title, text) {
    buyResultTitle.textContent = title;
    buyResultText.textContent = text;
    buyForm.hidden = true;
    buyResult.hidden = false;
    buyResultTitle.focus();
  }

  function checkout() {
    if (!currentBuy) return;
    if (isLive()) {
      if (currentBuy.link) {
        window.location.assign(withReference(currentBuy.link, currentBuy.reference));
        return;
      }
      showBuyResult("Online checkout is not available for this item yet", "Please use Message us and we will help.");
      return;
    }
    showBuyResult("No order was placed", "This is a demo, so no payment was taken.");
  }

  /* ---------- Message us ---------- */
  function productLabel(id) {
    if (id === "general") return "General question";
    if (id === "bundle") return "Cover and hub (ComCover 64 + ComHub 64)";
    var namedBundle = findBundle(id);
    if (namedBundle) return namedBundle.title + " (" + joinNames(bundleParts(namedBundle)) + ")";
    var product = findProduct(id);
    return product ? product.name : "General question";
  }

  function fillMessageProducts() {
    var select = document.getElementById("sender-product");
    if (!select) return;
    var html = '<option value="general">General question</option>' +
      '<option value="bundle">' + esc(productLabel("bundle")) + "</option>" +
      BUNDLES.map(function (bundle) {
        return '<option value="' + esc(bundle.id) + '">' + esc(bundle.title) + "</option>";
      }).join("");
    RANGES.forEach(function (range) {
      var items = PRODUCTS.filter(function (product) { return product.platform === range.id; });
      if (!items.length) return;
      html += '<optgroup label="' + esc(range.title) + '">' + items.map(function (product) {
        return '<option value="' + esc(product.id) + '">' + esc(product.name) + "</option>";
      }).join("") + "</optgroup>";
    });
    select.innerHTML = html;
  }

  function fillMessageColours(productId, preselect) {
    var row = document.getElementById("sender-colour-row");
    var select = document.getElementById("sender-colour");
    var product = findProduct(productId);
    if (!row || !select) return;
    if (!product || !product.colours || !product.colours.length) {
      select.innerHTML = "";
      row.hidden = true;
      return;
    }
    select.innerHTML = '<option value="">Not chosen yet</option>' +
      product.colours.map(function (colour) {
        return '<option value="' + esc(colour.label) + '">' + esc(colour.label) + "</option>";
      }).join("") +
      '<option value="Another colour">Another colour (say which in your message)</option>';
    select.value = preselect || "";
    if (select.value !== (preselect || "")) select.value = "";
    row.hidden = false;
  }

  function readMessage() {
    var colourRow = document.getElementById("sender-colour-row");
    return {
      name: document.getElementById("sender-name").value.trim(),
      email: document.getElementById("sender-email").value.trim(),
      product: document.getElementById("sender-product").value,
      colour: colourRow && !colourRow.hidden ? document.getElementById("sender-colour").value : "",
      message: document.getElementById("sender-note").value.trim(),
      botcheck: document.getElementById("sender-botcheck").checked
    };
  }

  function buildMailto(data) {
    var subject = "Enquiry: " + productLabel(data.product);
    var lines = ["Product: " + productLabel(data.product)];
    if (data.colour) lines.push("Colour: " + data.colour);
    if (data.name) lines.push("Name: " + data.name);
    if (data.email) lines.push("Email: " + data.email);
    lines.push("");
    lines.push(data.message || "");
    return "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
  }

  function refreshMailtoLink() {
    if (messageMailto) messageMailto.setAttribute("href", buildMailto(readMessage()));
  }

  function openMessage(id) {
    var target = id || "general";
    aboutId = target;
    var select = document.getElementById("sender-product");
    select.value = target;
    if (select.value !== target) select.value = "general";
    fillMessageColours(select.value, select.value === "general" || select.value === "bundle" ? "" : selectedColour(select.value));
    if (select.value === "general") {
      messageContext.textContent = "A general question about the shop.";
    } else if (select.value === "bundle" || findBundle(select.value)) {
      messageContext.textContent = "About the cover and hub pair.";
    } else {
      messageContext.textContent = "About: " + productLabel(select.value) + ".";
    }
    refreshMailtoLink();
    rememberFocus();
    messageDialog.showModal();
  }

  function resetMessageForm() {
    messageForm.reset();
    messageForm.hidden = false;
    messageResult.hidden = true;
    if (submitButton) submitButton.disabled = false;
  }

  function showMessageResult(title, text, mailtoHref) {
    resultTitle.textContent = title;
    resultText.textContent = text;
    if (resultMailto) {
      if (mailtoHref) {
        resultMailto.setAttribute("href", mailtoHref);
        resultMailto.hidden = false;
      } else {
        resultMailto.hidden = true;
      }
    }
    messageForm.hidden = true;
    messageResult.hidden = false;
    resultTitle.focus();
  }

  function sendWithWeb3Forms(data) {
    var mailto = buildMailto(data);
    if (submitButton) submitButton.disabled = true;
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: "Enquiry: " + productLabel(data.product),
        from_name: SHOP_NAME + " website",
        name: data.name,
        email: data.email,
        product: productLabel(data.product),
        colour: data.colour,
        message: data.message,
        botcheck: ""
      })
    })
      .then(function (response) {
        return response.json().then(function (body) { return response.ok && body && body.success; });
      })
      .then(function (ok) {
        if (ok) {
          showMessageResult("Your message was sent", "Thank you. We will reply by email.", null);
        } else {
          showMessageResult("Your message was not sent", "Something went wrong. Please email us instead.", mailto);
        }
      })
      .catch(function () {
        showMessageResult("Your message was not sent", "Something went wrong. Please email us instead.", mailto);
      })
      .then(function () {
        if (submitButton) submitButton.disabled = false;
      });
  }

  /* ---------- lightbox ---------- */
  function openLightbox(src, alt, caption) {
    var image = document.getElementById("lightbox-image");
    var cap = document.getElementById("lightbox-caption");
    if (!lightboxDialog || !image || !src) return;
    image.src = src;
    image.alt = alt || "";
    if (cap) cap.textContent = caption || "";
    rememberFocus();
    lightboxDialog.showModal();
  }

  /* ---------- product photo lightbox ---------- */
  var photoLightbox = document.getElementById("photo-lightbox");
  var plState = { photos: [], index: 0, card: null, name: "" };

  function cardPhotos(card, product) {
    var main = card.querySelector("[data-main-photo]");
    var current = main ? main.getAttribute("src") : "";
    var photos = (product.gallery || []).filter(function (item) { return item && item.src; }).map(function (item) {
      return { src: item.src, alt: item.alt || product.name };
    });
    if (photos.length < 2) {
      var colourPhotos = (product.colours || []).filter(function (colour) { return colour.image; }).map(function (colour) {
        return { src: colour.image, alt: colour.imageAlt || product.name };
      });
      if (colourPhotos.length > 1) photos = colourPhotos;
    }
    var index = -1;
    photos.forEach(function (photo, i) { if (photo.src === current) index = i; });
    if (index === -1) {
      photos = [{ src: current, alt: main ? main.getAttribute("alt") || product.name : product.name }];
      index = 0;
    }
    return { photos: photos, index: index };
  }

  function showLightboxPhoto() {
    var photo = plState.photos[plState.index];
    var image = document.getElementById("photo-lightbox-image");
    var title = document.getElementById("photo-lightbox-title");
    var many = plState.photos.length > 1;
    image.src = photo.src;
    image.alt = photo.alt || plState.name;
    title.textContent = many ? plState.name + " \u2014 " + (plState.index + 1) + " / " + plState.photos.length : plState.name;
    photoLightbox.querySelectorAll("[data-pl-step]").forEach(function (button) { button.hidden = !many; });
    var thumbs = document.getElementById("photo-lightbox-thumbs");
    thumbs.hidden = !many;
    thumbs.querySelectorAll("[data-pl-index]").forEach(function (button) {
      var on = Number(button.getAttribute("data-pl-index")) === plState.index;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    // Keep the card photo in step with the lightbox.
    var card = plState.card;
    if (card) {
      var mainPhoto = card.querySelector("[data-main-photo]");
      if (mainPhoto) {
        mainPhoto.src = photo.src;
        mainPhoto.alt = photo.alt || plState.name;
      }
      card.querySelectorAll("[data-gallery-src]").forEach(function (button) {
        button.setAttribute("aria-pressed", button.getAttribute("data-gallery-src") === photo.src ? "true" : "false");
      });
    }
  }

  function openPhotoLightbox(button) {
    var card = button.closest("[data-product]");
    var product = card ? findProduct(card.getAttribute("data-product")) : null;
    if (!photoLightbox || !product || !card.querySelector("[data-main-photo]")) return;
    var set = cardPhotos(card, product);
    plState = { photos: set.photos, index: set.index, card: card, name: product.name };
    var thumbs = document.getElementById("photo-lightbox-thumbs");
    thumbs.innerHTML = set.photos.map(function (photo, i) {
      return '<button type="button" class="pl-thumb" data-pl-index="' + i + '" aria-label="Photo ' + (i + 1) + " of " + set.photos.length + '">' +
        '<img src="' + esc(photo.src) + '" alt="" loading="lazy" decoding="async"></button>';
    }).join("");
    showLightboxPhoto();
    rememberFocus();
    photoLightbox.showModal();
    photoLightbox.querySelector(".pl-close").focus();
  }

  function stepLightbox(step) {
    var n = plState.photos.length;
    if (n < 2) return;
    plState.index = (plState.index + step + n) % n;
    showLightboxPhoto();
  }

  if (photoLightbox) {
    photoLightbox.addEventListener("click", function (event) {
      var step = event.target.closest("[data-pl-step]");
      if (step) {
        stepLightbox(Number(step.getAttribute("data-pl-step")));
        return;
      }
      var pick = event.target.closest("[data-pl-index]");
      if (pick) {
        plState.index = Number(pick.getAttribute("data-pl-index"));
        showLightboxPhoto();
        return;
      }
      if (event.target === photoLightbox || event.target.classList.contains("pl-stage")) photoLightbox.close();
    });
    photoLightbox.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") { event.preventDefault(); stepLightbox(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); stepLightbox(-1); }
    });
    photoLightbox.addEventListener("close", function () {
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    });
    var touchX = null;
    photoLightbox.addEventListener("touchstart", function (event) {
      touchX = event.touches.length === 1 ? event.touches[0].clientX : null;
    }, { passive: true });
    photoLightbox.addEventListener("touchend", function (event) {
      if (touchX == null) return;
      var dx = event.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ---------- start ---------- */
  renderHero();
  renderCatalogue();
  renderBundle();
  renderBundles();
  fillMessageProducts();
  fillShared();

  document.addEventListener("click", function (event) {
    var chip = event.target.closest("[data-colour]");
    if (chip) {
      var card = chip.closest("[data-product]");
      card.querySelectorAll("[data-colour]").forEach(function (button) {
        button.setAttribute("aria-pressed", button === chip ? "true" : "false");
      });
      card.style.setProperty("--swatch", safeHex(chip.getAttribute("data-swatch")));
      var picked = card.querySelector("[data-picked]");
      if (picked) picked.textContent = chip.getAttribute("data-label");
      var nextImage = chip.getAttribute("data-image");
      if (nextImage) {
        var mainPhoto = card.querySelector("[data-main-photo]");
        if (mainPhoto) {
          mainPhoto.src = nextImage;
          mainPhoto.alt = chip.getAttribute("data-image-alt") || chip.getAttribute("data-label") || "";
        }
      }
      return;
    }
    var option = event.target.closest("[data-option]");
    if (option) {
      var optionCard = option.closest("[data-product]");
      optionCard.querySelectorAll('[data-option="' + option.getAttribute("data-option") + '"]').forEach(function (button) {
        button.setAttribute("aria-pressed", button === option ? "true" : "false");
      });
      var priceEl = optionCard.querySelector("[data-price-display]");
      if (priceEl) priceEl.textContent = pounds(option.getAttribute("data-price"));
      return;
    }
    var thumb = event.target.closest("[data-gallery-src]");
    if (thumb) {
      var galleryCard = thumb.closest("[data-product]");
      var galleryPhoto = galleryCard.querySelector("[data-main-photo]");
      if (galleryPhoto) {
        galleryPhoto.src = thumb.getAttribute("data-gallery-src");
        galleryPhoto.alt = thumb.getAttribute("data-gallery-alt") || "";
      }
      galleryCard.querySelectorAll("[data-gallery-src]").forEach(function (button) {
        button.setAttribute("aria-pressed", button === thumb ? "true" : "false");
      });
      return;
    }
    var photoOpen = event.target.closest("[data-photo-open]");
    if (photoOpen) {
      openPhotoLightbox(photoOpen);
      return;
    }
    var light = event.target.closest("[data-lightbox]");
    if (light) {
      openLightbox(light.getAttribute("data-lightbox"), light.getAttribute("data-lightbox-alt"), light.getAttribute("data-lightbox-caption"));
      return;
    }
    var buy = event.target.closest("[data-buy]");
    if (buy) {
      openBuy(buy.getAttribute("data-buy"));
      return;
    }
    var message = event.target.closest("[data-message]");
    if (message) {
      openMessage(message.getAttribute("data-message"));
    }
  });

  document.querySelectorAll("[data-close]").forEach(function (button) {
    button.addEventListener("click", function () {
      button.closest("dialog").close();
    });
  });

  [buyDialog, messageDialog, lightboxDialog].filter(Boolean).forEach(function (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      if (dialog === messageDialog) resetMessageForm();
      if (dialog === buyDialog) resetBuyForm();
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    });
  });

  document.getElementById("buy-to-message").addEventListener("click", function () {
    buyDialog.close();
    openMessage(aboutId);
  });

  if (buyCheckout) buyCheckout.addEventListener("click", checkout);

  document.getElementById("sender-product").addEventListener("change", function (event) {
    var value = event.target.value;
    fillMessageColours(value, "");
    refreshMailtoLink();
  });
  messageForm.addEventListener("input", refreshMailtoLink);
  messageForm.addEventListener("change", refreshMailtoLink);

  messageForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = readMessage();
    if (data.botcheck) return; // spam trap
    if (WEB3FORMS_KEY) {
      sendWithWeb3Forms(data);
      return;
    }
    if (isLive()) {
      var mailto = buildMailto(data);
      showMessageResult("Your email is ready to send", "Your email app should open with your message ready. If it does not, use the link below.", mailto);
      window.location.href = mailto;
      return;
    }
    showMessageResult("Your message was not sent", "This is a demo, so nothing was stored or passed on.", null);
  });
})();
