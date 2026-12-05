/**
 * Shop name, products, prices and the featured pair live here only.
 * Prices are whole pounds. Colour chips use stand-in swatches.
 * Founders uses a gold stand-in, from the warm glow in the ComCover demo.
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
      "Styled for a Spectrum Next or N-GO setup"
    ],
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
    priceOnRequest: true,
    summary: "An SD card case shaped like a cassette tape.",
    points: [
      "Shaped like a cassette",
      "Available in purple, yellow, green and blue"
    ],
    art: "tape",
    printed: "3D-printed",
    image: "images/sd-cassette-purple.jpg",
    imageAlt: "Purple SD Cassette, an SD card case shaped like a cassette tape",
    colours: [
      { id: "purple", label: "Purple", swatch: "#6b3fa0", image: "images/sd-cassette-purple.jpg", imageAlt: "Purple SD Cassette, an SD card case shaped like a cassette tape" },
      { id: "yellow", label: "Yellow", swatch: "#e6c017", image: "images/sd-cassette-yellow.jpg", imageAlt: "Yellow SD Cassette, an SD card case shaped like a cassette tape" },
      { id: "green", label: "Green", swatch: "#2f9e44", image: "images/sd-cassette-green.jpg", imageAlt: "Green SD Cassette, an SD card case shaped like a cassette tape" },
      { id: "blue", label: "Blue", swatch: "#2a6fdb", image: "images/sd-cassette-blue.jpg", imageAlt: "Blue SD Cassette with NextTape lettering, an SD card case shaped like a cassette tape" }
    ]
  },
  {
    id: "white-microdrive",
    platform: "spectrum",
    image: "images/white-microdrive.jpg",
    imageAlt: "The White Microdrive with a rainbow stripe, a USB stick inserted, and its packaging box",
    name: "The White Microdrive",
    price: 35,
    summary: "Microdrive-style retro USB storage.",
    points: [
      "Styled like a classic Microdrive",
      "The white finish"
    ],
    art: "microdrive",
    printed: "3D-printed shell",
    swatch: "#f7f4ee"
  },
  {
    id: "microdrive-2",
    platform: "spectrum",
    name: "The Microdrive 2",
    price: 65,
    summary: "Retro Microdrive-style device.",
    points: [
      "A separate model from the White Microdrive",
      "Microdrive styling for the desk"
    ],
    art: "microdrive2",
    printed: "3D-printed shell",
    swatch: "#d8d2c8"
  },
  {
    id: "the-tape",
    platform: "spectrum",
    name: "The Tape",
    price: 22,
    summary: "Cassette-shaped 8GB USB drive.",
    points: [
      "Shaped like a cassette",
      "8GB of USB storage"
    ],
    art: "tape",
    printed: "3D-printed shell",
    swatch: "#d7ecf4"
  },
  {
    id: "rom-cartridge",
    platform: "spectrum",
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
    comingSoon: true,
    name: "NextHub",
    summary: "A hub accessory for the ZX Spectrum Next.",
    points: ["Styled to match the Spectrum Next", "Slide-out storage"],
    art: "hub",
    printed: "3D-printed",
    image: "images/nexthub.jpg",
    imageAlt: "The NextHub in purple with rainbow stripes"
  },
  {
    id: "nextrack",
    platform: "next",
    comingSoon: true,
    name: "NextRack",
    summary: "A rack to organise and display a Spectrum Next setup.",
    points: ["Holds ZX Spectrum Next game cassettes", "Sits with the machine"],
    art: "rack",
    printed: "3D-printed",
    image: "images/nextrack.jpg",
    imageAlt: "A black NextRack loaded with ZX Spectrum Next game cassettes"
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


/** Extra names from the public HW3D retro computing page — coming soon, not priced here. */
var HW3D_EXAMPLES = [
  { name: "NextHub", note: "A hub accessory for the ZX Spectrum Next." },
  { name: "NextRack", note: "A rack to organise and display a Spectrum Next setup." },
  { name: "NextRack Expansion", note: "Extra capacity for the NextRack." },
  { name: "NextBox", note: "A storage and transport box for the Spectrum Next and its accessories." },
  { name: "SpecRack", note: "A rack for a ZX Spectrum setup." },
  { name: "SpecRack Expansion", note: "Extra capacity for the SpecRack." },
  { name: "ComRack Expansion", note: "Extra capacity for the ComRack." }
];

var FEATURED_BUNDLE = {
  title: "Cover and hub",
  productIds: ["comcover", "comhub"],
  blurb: "ComCover 64 and the ComHub 64, often chosen together."
};

(function () {
  var buyDialog = document.getElementById("buy-dialog");
  var messageDialog = document.getElementById("message-dialog");
  var buyTitle = document.getElementById("buy-title");
  var buyDetail = document.getElementById("buy-detail");
  var messageContext = document.getElementById("message-context");
  var messageForm = document.getElementById("message-form");
  var messageResult = document.getElementById("message-result");
  var resultTitle = document.getElementById("result-title");
  var buyForm = document.getElementById("buy-form");
  var buyResult = document.getElementById("buy-result");
  var buyResultTitle = document.getElementById("buy-result-title");
  var buyCheckout = document.getElementById("buy-checkout");
  var lastFocus = null;
  var aboutId = "general";
  var restoreFocus = true;

  function pounds(amount) {
    return "£" + String(Math.round(Number(amount)));
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function safeHex(value) {
    return /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#d2bc96";
  }

  function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i += 1) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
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
        '<button type="button" class="chip" data-colour data-label="' + esc(colour.label) +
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
      '<div class="photo">' +
      '<img src="' + esc(photo.src) + '" alt="' + esc(photo.alt) + '" width="1000" height="750" loading="lazy" decoding="async" data-main-photo>' +
      "</div>";
    if (gallery.length > 1) {
      var thumbs = gallery.map(function (item, index) {
        return (
          '<button type="button" class="thumb" data-gallery-src="' + esc(item.src) +
          '" data-gallery-alt="' + esc(item.alt || product.name) +
          '" aria-pressed="' + (index === 0 ? "true" : "false") + '" aria-label="Photo ' + (index + 1) + ' of ' + gallery.length + '">' +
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
    var requestOnly = product.priceOnRequest || product.comingSoon;
    var badges = '<div class="badge-row">' +
      (product.comingSoon ? '<span class="badge perk">Coming soon</span>' : "") +
      (product.priceOnRequest ? '<span class="badge perk">Price on request</span>' : "") +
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
    if (product.priceOnRequest) {
      price = '<p class="price request">Price on request</p>';
    } else if (!product.comingSoon && product.price != null) {
      price = '<p class="price">' + pounds(product.price) + "</p>" +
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
    var actions = requestOnly
      ? '<div class="actions soon-actions">' +
        '<button type="button" class="btn ghost" data-message="' + esc(product.id) + '">Message us</button>' +
        "</div>"
      : '<div class="actions">' +
        '<button type="button" class="btn primary" data-buy="' + esc(product.id) + '">Buy now</button>' +
        '<button type="button" class="btn ghost" data-message="' + esc(product.id) + '">Message us</button>' +
        "</div>";
    return (
      '<article class="card' + (requestOnly ? " soon" : "") + '" id="product-' + esc(product.id) + '" data-product="' + esc(product.id) + '" style="--swatch:' + safeHex(swatch) + '">' +
      mediaMarkup(product) +
      '<div class="card-body">' +
      badges +
      "<h3>" + esc(product.name) + "</h3>" +
      price +
      '<p class="summary">' + esc(product.summary) + "</p>" +
      (points ? '<ul class="ticks">' + points + "</ul>" : "") +
      colourControls(product) +
      review +
      demo +
      actions +
      "</div></article>"
    );
  }

  function selectedColour(id) {
    var card = document.querySelector('[data-product="' + id + '"]');
    if (!card) return "";
    var pressed = card.querySelector('[data-colour][aria-pressed="true"]');
    return pressed ? pressed.getAttribute("data-label") : "";
  }

  function fillNameAndPrice() {
    document.querySelectorAll("[data-shop-name]").forEach(function (el) {
      el.textContent = SHOP_NAME;
    });
    document.title = SHOP_NAME;
    document.querySelectorAll("[data-name-for]").forEach(function (el) {
      var product = findProduct(el.getAttribute("data-name-for"));
      if (product) el.textContent = product.name;
    });
    document.querySelectorAll("[data-price-for]").forEach(function (el) {
      var product = findProduct(el.getAttribute("data-price-for"));
      if (product) el.textContent = pounds(product.price);
    });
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
    { id: "next", title: "Spectrum Next", htmlId: "spectrum-next", intro: "Covers, a hub, racks, an SD cassette and a storage box made to sit with the ZX Spectrum Next." },
    { id: "ngo", title: "N-GO", htmlId: "n-go", intro: "The N-GO Case, in the standard Spectrum colours plus Translucent Magenta. UK postage is included." },
    { id: "spectrum", title: "ZX Spectrum", intro: "Microdrive-style storage, cassette and cartridge USB bits, and racks for the classic Spectrum." },
    { id: "commodore", title: "Commodore", intro: "Covers, a hub, a tape rack and magnets for the C64 and the C64 Ultimate." }
  ];

  function renderCatalogue() {
    var root = document.getElementById("catalogue-root");
    if (!root) return;
    root.innerHTML = RANGES.map(function (range) {
      var items = PRODUCTS.filter(function (product) { return product.platform === range.id; });
      if (!items.length) return "";
      var sectionId = range.htmlId || range.id;
      var grid = items.map(renderProduct).join("");
      var bundle = range.id === "commodore" ? '<article class="panel examples" id="bundle-slot" aria-labelledby="bundle-title"></article>' : "";
      return (
        '<section class="range-block" id="' + esc(sectionId) + '" aria-labelledby="' + esc(sectionId) + '-title">' +
        '<h3 class="range-title" id="' + esc(sectionId) + '-title">' + esc(range.title) + "</h3>" +
        '<p class="section-intro">' + esc(range.intro) + "</p>" +
        '<div class="grid">' + grid + "</div>" +
        bundle +
        "</section>"
      );
    }).join("");
  }

  function renderBundle() {
    var slot = document.getElementById("bundle-slot");
    var items = FEATURED_BUNDLE.productIds.map(findProduct).filter(Boolean);
    if (!slot || items.length < 2) return;
    var total = items.reduce(function (sum, item) { return sum + item.price; }, 0);
    slot.innerHTML =
      '<h3 id="bundle-title">Often bought together</h3>' +
      "<p>" + esc(FEATURED_BUNDLE.blurb) + "</p>" +
      "<p><strong>" + esc(FEATURED_BUNDLE.title) + "</strong></p>" +
      "<ul class=\"bundle-list\">" +
      items.map(function (item) {
        return "<li><a href=\"#product-" + esc(item.id) + "\">" + esc(item.name) + "</a><span>" + pounds(item.price) + "</span></li>";
      }).join("") +
      "</ul>" +
      '<p class="price">' + pounds(total) + "</p>" +
      '<div class="actions">' +
      '<button type="button" class="btn primary" data-buy="bundle">Buy now</button>' +
      '<button type="button" class="btn ghost" data-message="bundle">Message us</button>' +
      "</div>";
  }

  function resetMessageForm() {
    messageForm.reset();
    messageForm.hidden = false;
    messageResult.hidden = true;
  }

  function resetBuyForm() {
    if (buyForm) buyForm.hidden = false;
    if (buyResult) buyResult.hidden = true;
  }

  function setBuyThumb(id) {
    var thumb = document.getElementById("buy-thumb");
    if (!thumb) return;
    var product = null;
    if (id === "bundle") {
      var items = FEATURED_BUNDLE.productIds.map(findProduct).filter(function (item) { return item && item.image; });
      product = items[0] || null;
    } else {
      product = findProduct(id);
    }
    if (product) {
      var src = product.image;
      var alt = product.imageAlt || product.name;
      if (id && id !== "bundle") {
        var colourId = selectedColour(id);
        var colours = product.colours || [];
        for (var c = 0; c < colours.length; c += 1) {
          if (colours[c].label === colourId && colours[c].image) {
            src = colours[c].image;
            alt = colours[c].imageAlt || alt;
          }
        }
      }
    }
    if (product && src) {
      thumb.src = src;
      thumb.alt = alt;
      thumb.hidden = false;
    } else {
      thumb.removeAttribute("src");
      thumb.alt = "";
      thumb.hidden = true;
    }
  }

  function openLightbox(src, alt, caption) {
    var dialog = document.getElementById("lightbox-dialog");
    var image = document.getElementById("lightbox-image");
    var cap = document.getElementById("lightbox-caption");
    if (!dialog || !image || !src) return;
    image.src = src;
    image.alt = alt || "";
    if (cap) cap.textContent = caption || "";
    rememberFocus();
    dialog.showModal();
  }

  function rememberFocus() {
    var active = document.activeElement;
    if (active && active.closest && active.closest("dialog")) return;
    lastFocus = active;
  }

  function openBuy(id) {
    aboutId = id || "general";
    if (id === "bundle") {
      var items = FEATURED_BUNDLE.productIds.map(findProduct).filter(Boolean);
      var total = items.reduce(function (sum, item) { return sum + item.price; }, 0);
      buyTitle.textContent = FEATURED_BUNDLE.title;
      buyDetail.textContent = items.map(function (item) {
        return item.name + ", " + pounds(item.price);
      }).join(", and ") + ". Total " + pounds(total) + ".";
    } else {
      var product = findProduct(id);
      if (!product || product.comingSoon || product.priceOnRequest) return;
      var colour = selectedColour(id);
      var postage = product.postage ? " " + product.postage + "." : "";
      buyTitle.textContent = product.name;
      buyDetail.textContent = (colour ? "Colour: " + colour + ". " : "") + "Price: " + pounds(product.price) + "." + postage;
    }
    setBuyThumb(id);
    resetBuyForm();
    rememberFocus();
    buyDialog.showModal();
  }

  function openMessage(id) {
    aboutId = id || "general";
    var sentence = "A general question about the shop.";
    if (id === "bundle") {
      sentence = "About the cover and hub, bought together.";
    } else {
      var product = findProduct(id);
      if (product) {
        var colour = selectedColour(id);
        sentence = "About " + product.name + (colour ? ", " + colour : "") + ".";
      }
    }
    messageContext.textContent = sentence;
    resetMessageForm();
    rememberFocus();
    if (buyDialog.open) {
      restoreFocus = false;
      buyDialog.close();
      restoreFocus = true;
    }
    messageDialog.showModal();
  }

  fillNameAndPrice();
  renderHero();
  renderCatalogue();
  renderBundle();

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
    var thumb = event.target.closest("[data-gallery-src]");
    if (thumb) {
      var card = thumb.closest("[data-product]");
      var mainPhoto = card.querySelector("[data-main-photo]");
      if (mainPhoto) {
        mainPhoto.src = thumb.getAttribute("data-gallery-src");
        mainPhoto.alt = thumb.getAttribute("data-gallery-alt") || "";
      }
      card.querySelectorAll("[data-gallery-src]").forEach(function (button) {
        button.setAttribute("aria-pressed", button === thumb ? "true" : "false");
      });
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

  var lightboxDialog = document.getElementById("lightbox-dialog");
  [buyDialog, messageDialog, lightboxDialog].filter(Boolean).forEach(function (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      if (dialog === messageDialog) resetMessageForm();
      if (dialog === buyDialog) resetBuyForm();
      if (restoreFocus && lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    });
  });

  document.getElementById("buy-to-message").addEventListener("click", function () {
    openMessage(aboutId);
  });

  if (buyCheckout) {
    buyCheckout.addEventListener("click", function () {
      if (buyForm) buyForm.hidden = true;
      if (buyResult) buyResult.hidden = false;
      if (buyResultTitle && typeof buyResultTitle.focus === "function") buyResultTitle.focus();
    });
  }

  messageForm.addEventListener("submit", function (event) {
    event.preventDefault();
    messageForm.reset();
    messageForm.hidden = true;
    messageResult.hidden = false;
    resultTitle.focus();
  });
})();
