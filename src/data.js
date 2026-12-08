// ====== EDIT THIS FILE to change contact info, titles and text ======

export const CONTACT = {
  whatsapp: "8801XXXXXXXXX", // country code + number, no + or spaces
  phoneDisplay: "01XXX-XXXXXX",
  facebook: "https://facebook.com/your-page",
};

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
  title: { en: p.en, bn: p.bn },
}));

export const TEXT = {
  en: {
    brand: "SYLBET",
    heroTag: "Handmade Cane Furniture",
    heroTitle: "Cane Sofa Collection",
    heroSub: "Every design we make, in one place. Swipe to see them all.",
    cta: "Order on WhatsApp",
    ctaCall: "Call Now",
    count: (i, n) => `${i} / ${n}`,
    whyTitle: "Why SYLBET Cane Sofa",
    features: [
      { icon: "🌿", t: "100% Cane Made", d: "Real cane, handwoven by skilled craftsmen." },
      { icon: "🚚", t: "Delivery All Over Bangladesh", d: "We deliver to every district, safely packed." },
      { icon: "🪑", t: "Strong & Long Lasting", d: "Solid frame built for everyday family use." },
      { icon: "🛋️", t: "Soft Foam Cushion", d: "Comfortable seating with your choice of cushion." },
      { icon: "🎨", t: "Many Designs", d: "2-seater, 3-seater, full sets and armchairs." },
      { icon: "🏠", t: "Fits Any Space", d: "Living room, balcony, garden or office." },
    ],
    orderTitle: "Ready to order?",
    orderSub: "Message us the design you like and we will reply with details.",
    footer: "Handmade in Sylhet, Bangladesh",
    msg: "Hello SYLBET, I want to know about the cane sofa.",
  },
  bn: {
    brand: "SYLBET",
    heroTag: "হ্যান্ডমেড বেতের ফার্নিচার",
    heroTitle: "বেতের সোফা কালেকশন",
    heroSub: "আমাদের সব ডিজাইন এক জায়গায়। স্লাইড করে সবগুলো দেখুন।",
    cta: "হোয়াটসঅ্যাপে অর্ডার করুন",
    ctaCall: "কল করুন",
    count: (i, n) => `${i} / ${n}`,
    whyTitle: "কেন SYLBET বেতের সোফা",
    features: [
      { icon: "🌿", t: "১০০% বেত দিয়ে তৈরি", d: "দক্ষ কারিগরের হাতে বোনা আসল বেত।" },
      { icon: "🚚", t: "সারা বাংলাদেশে ডেলিভারি", d: "সব জেলায় নিরাপদ প্যাকিংয়ে ডেলিভারি।" },
      { icon: "🪑", t: "মজবুত ও টেকসই", d: "প্রতিদিনের ব্যবহারের জন্য শক্ত ফ্রেম।" },
      { icon: "🛋️", t: "নরম ফোম কুশন", d: "আরামদায়ক বসা, পছন্দমতো কুশন।" },
      { icon: "🎨", t: "অনেক ডিজাইন", d: "২ সিটার, ৩ সিটার, ফুল সেট ও সিঙ্গেল চেয়ার।" },
      { icon: "🏠", t: "যেকোনো জায়গায় মানানসই", d: "ড্রয়িংরুম, বারান্দা, বাগান বা অফিস।" },
    ],
    orderTitle: "অর্ডার করতে চান?",
    orderSub: "পছন্দের ডিজাইনটি আমাদের জানান, আমরা বিস্তারিত জানিয়ে দেব।",
    footer: "সিলেট, বাংলাদেশে হাতে তৈরি",
    msg: "আসসালামু আলাইকুম, আমি বেতের সোফা সম্পর্কে জানতে চাই।",
  },
};
