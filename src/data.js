// ====== EDIT THIS FILE to change contact info, titles and text ======

export const CONTACT = {
  whatsapp: "8801985753902", // country code + number, no + or spaces
  phone: "+8801985753902",
  phoneDisplay: "01985-753902",
  facebook: "https://www.facebook.com/sylbets",
};

export const CATS = [
  { id: "all", en: "All", bn: "সব" },
  { id: "carpet", en: "Carpet", bn: "Carpet" },
  { id: "beni", en: "Beni Box", bn: "Beni Box" },
  { id: "box", en: "Box", bn: "Box" },
  { id: "surjo", en: "Surjo Carpet", bn: "Surjo Carpet" },
  { id: "bentu", en: "Bentu", bn: "Bentu" },
];

const catOf = (f) =>
  f.startsWith("surjo-carpet") ? "surjo"
  : f.startsWith("beni-box") ? "beni"
  : f.startsWith("bentu") ? "bentu"
  : f.startsWith("carpet") ? "carpet"
  : f.startsWith("box") ? "box"
  : "other";

// One line per photo, in the order they appear in the slider.
// To add a sofa: put the image in /public/sofas/ and add a line here.
// To rename a title: just edit "en" (English) and "bn" (Bengali).
const PHOTOS = [
  { file: "carpet-sofa-set-2-2-1-with-table.jpg", en: "Carpet Sofa Set 2+2+1 with Table", bn: "Carpet সোফা সেট ২+২+১ (টেবিলসহ)" },
  { file: "beni-box-sofa-set-2-2-1-with-table.jpg", en: "Beni Box Sofa Set 2+2+1 with Table", bn: "Beni Box সোফা সেট ২+২+১ (টেবিলসহ)" },
  { file: "bentu-sofa-set-2-2-1-with-table.jpg", en: "Bentu Sofa Set 2+2+1 with Table", bn: "Bentu সোফা সেট ২+২+১ (টেবিলসহ)" },
  { file: "beni-box-3-seater-sofa-velvet-full-foam-square-table.jpg", en: "Beni Box 3-Seater Sofa, Velvet Full Foam, with Square Table", bn: "Beni Box ৩ সিটার সোফা (ভেলভেট ফুল ফোম, স্কয়ার টেবিলসহ)" },
  { file: "carpet-3-seater-sofa.jpg", en: "Carpet 3-Seater Sofa", bn: "Carpet ৩ সিটার সোফা" },
  { file: "carpet-3-seater-sofa-premium-velvet-foam.jpg", en: "Carpet 3-Seater Sofa with Premium Velvet Foam", bn: "Carpet ৩ সিটার সোফা (প্রিমিয়াম ভেলভেট ফোম)" },
  { file: "carpet-2-seater-sofa-square-table.jpg", en: "Carpet 2-Seater Sofa with Square Table", bn: "Carpet ২ সিটার সোফা (স্কয়ার টেবিলসহ)" },
  { file: "carpet-2-seater-sofa-foam-glass-table.jpg", en: "Carpet 2-Seater Sofa with Foam & Glass System Table", bn: "Carpet ২ সিটার সোফা (ফোম ও গ্লাস সিস্টেম টেবিলসহ)" },
  { file: "carpet-2-seater-sofa-foam.jpg", en: "Carpet 2-Seater Sofa with Foam", bn: "Carpet ২ সিটার সোফা (ফোমসহ)" },
  { file: "carpet-2-seater-sofa-foam-2.jpg", en: "Carpet 2-Seater Sofa with Foam", bn: "Carpet ২ সিটার সোফা (ফোমসহ)" },
  { file: "carpet-2-seater-sofa-seat-foam.jpg", en: "Carpet 2-Seater Sofa with Seat Foam", bn: "Carpet ২ সিটার সোফা (সিট ফোমসহ)" },
  { file: "carpet-2-seater-sofa-velvet-seat-foam.jpg", en: "Carpet 2-Seater Sofa with Velvet Seat Foam", bn: "Carpet ২ সিটার সোফা (ভেলভেট সিট ফোমসহ)" },
  { file: "carpet-2-seater-sofa.jpg", en: "Carpet 2-Seater Sofa", bn: "Carpet ২ সিটার সোফা" },
  { file: "surjo-carpet-2-seater-sofa.jpg", en: "Surjo Carpet 2-Seater Sofa", bn: "Surjo Carpet ২ সিটার সোফা" },
  { file: "surjo-carpet-2-seater-sofa-foam.jpg", en: "Surjo Carpet 2-Seater Sofa with Foam", bn: "Surjo Carpet ২ সিটার সোফা (ফোমসহ)" },
  { file: "beni-box-sofa.jpg", en: "Beni Box Sofa", bn: "Beni Box সোফা" },
  { file: "beni-box-2-seater-sofa-foam.jpg", en: "Beni Box 2-Seater Sofa with Foam", bn: "Beni Box ২ সিটার সোফা (ফোমসহ)" },
  { file: "bentu-2-seater-sofa.jpg", en: "Bentu 2-Seater Sofa", bn: "Bentu ২ সিটার সোফা" },
  { file: "bentu-2-seater-sofa-2.jpg", en: "Bentu 2-Seater Sofa", bn: "Bentu ২ সিটার সোফা" },
  { file: "bentu-2-seater-sofa-3.jpg", en: "Bentu 2-Seater Sofa", bn: "Bentu ২ সিটার সোফা" },
  { file: "bentu-2-seater-sofa-foam.jpg", en: "Bentu 2-Seater Sofa with Foam", bn: "Bentu ২ সিটার সোফা (ফোমসহ)" },
  { file: "box-2-seater-sofa-foam.jpg", en: "Box 2-Seater Sofa with Foam", bn: "Box ২ সিটার সোফা (ফোমসহ)" },
  { file: "box-2-seater-sofa.jpg", en: "Box 2-Seater Sofa", bn: "Box ২ সিটার সোফা" },
  { file: "cane-2-seater-sofa.jpg", en: "2-Seater Cane Sofa", bn: "২ সিটার বেতের সোফা" },
  { file: "box-single-seater-sofa.jpg", en: "Box Single Seater Sofa", bn: "Box সিঙ্গেল সিটার সোফা" },
  { file: "box-1-seater-sofa.jpg", en: "Box 1-Seater Sofa", bn: "Box ১ সিটার সোফা" },
  { file: "carpet-single-seater-sofa.jpg", en: "Carpet Single Seater Sofa", bn: "Carpet সিঙ্গেল সিটার সোফা" },
];

export const SOFAS = PHOTOS.map((p) => ({
  src: `/sofas/${p.file}`,
  cat: catOf(p.file),
  title: { en: p.en, bn: p.bn },
}));

export const HERO_IMG = "/sofas/carpet-sofa-set-2-2-1-with-table.jpg";
export const BANNER_IMG = "/sofas/beni-box-sofa-set-2-2-1-with-table.jpg";

export const TEXT = {
  bn: {
    nav: { home: "হোম", catalog: "কালেকশন", about: "আমাদের কথা", contact: "যোগাযোগ" },
    headline: "প্রতিটি সোফার একটি গল্প আছে",
    catalogTitle: "আমাদের কালেকশন",
    more: "আরও দেখুন",
    less: "কম দেখুন",
    aboutTitle: "আমাদের কথা",
    about: [
      "\"সন্ধ্যার চা, বারান্দার বাতাস, আর পাশে প্রিয় মানুষ...\" ❤️",
      "এই মুহূর্তগুলোর জন্য দরকার একটু আরাম, একটু নিজের মতো করে সাজানো কোণ।",
      "আমাদের কারিগরের হাতে বোনা প্রতিটি বেতের সোফায় মিশে আছে ঘাম, যত্ন আর ভালোবাসা। মেশিনে নয়, মন দিয়ে হাতে তৈরি। 🤍",
      "আজ যে সোফায় বসে আপনি হাসবেন, কাল সেখানেই বড় হবে আপনার সন্তানের গল্প।",
    ],
    types: "বেতের সোফা ২ সিটার",
    typeList: ["BENI BOX", "CARPET", "BOX", "SURJO CARPET", "BENTU"],
    quote: "মেশিনে নয়, মন দিয়ে হাতে তৈরি।",
    quoteBy: "— SYLBET কারিগর",
    feats: ["১০০% বেত দিয়ে তৈরি", "সারা বাংলাদেশে ডেলিভারি", "মজবুত ও টেকসই", "নরম ফোম কুশন"],
    quick: "দ্রুত লিংক",
    find: "আমাদের খুঁজুন",
    order: "অর্ডার করুন",
    orderText: "পছন্দের ডিজাইনটি আমাদের জানান, আমরা বিস্তারিত জানিয়ে দেব।",
    wa: "হোয়াটসঅ্যাপে অর্ডার",
    call: "কল করুন",
    footer: "সিলেট, বাংলাদেশে হাতে তৈরি",
    msg: (t) => t ? `আসসালামু আলাইকুম, আমি "${t}" সোফাটি সম্পর্কে জানতে চাই।` : "আসসালামু আলাইকুম, আমি বেতের সোফা সম্পর্কে জানতে চাই।",
  },
  en: {
    nav: { home: "Home", catalog: "Catalog", about: "About", contact: "Contact" },
    headline: "Every sofa has a story",
    catalogTitle: "Our Catalog",
    more: "Show more",
    less: "Show less",
    aboutTitle: "About Us",
    about: [
      "\"Evening tea, the balcony breeze, and your favourite person beside you...\" ❤️",
      "Moments like these need a little comfort, a corner arranged your own way.",
      "Every cane sofa woven by our craftsmen carries sweat, care and love. Made by hand, with heart, not by machine. 🤍",
      "The sofa where you laugh today is where your child's stories will grow tomorrow.",
    ],
    types: "Cane Sofa 2-Seater",
    typeList: ["BENI BOX", "CARPET", "BOX", "SURJO CARPET", "BENTU"],
    quote: "Made by hand, with heart, not by machine.",
    quoteBy: "— SYLBET craftsmen",
    feats: ["100% real cane", "Delivery all over Bangladesh", "Strong & long lasting", "Soft foam cushion"],
    quick: "Quick Links",
    find: "Find Us",
    order: "Order",
    orderText: "Tell us the design you like and we will reply with details.",
    wa: "Order on WhatsApp",
    call: "Call Now",
    footer: "Handmade in Sylhet, Bangladesh",
    msg: (t) => t ? `Hello SYLBET, I want to know about "${t}".` : "Hello SYLBET, I want to know about the cane sofa.",
  },
};
