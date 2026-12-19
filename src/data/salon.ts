import type { GalleryPhoto, ServiceCategory, Testimonial } from '../types';

export const SALON_INFO = {
  name: 'Saloon Glow',
  phoneDisplay: '07034533489',
  phoneHref: 'tel:07034533489',
  email: 'saloonglow@gmail.com',
  emailHref: 'mailto:saloonglow@gmail.com',
  hoursSummary: 'Mon–Sat: 8:30 AM – 8:00 PM',
  sundayHours: 'Sun: 11:00 AM – 6:00 PM',
  currencySymbol: '₦',
  stylists: [
    'First Available Specialist',
    'Adaeze — Lead Hair Stylist',
    'Tunde — Master Barber',
    'Claire — Skincare Specialist',
    'Maya — Nail & Brow Artist',
  ],
};

export const IMAGES = {
  heroSalon: '/src/assets/images/hero_salon_interior_1797708056113.jpg',
  galleryStyling: '/src/assets/images/salon_gallery_styling_1797708054348.jpg',
  hairStyling: '/src/assets/images/service_hair_styling_1797708056181.jpg',
  shaving: '/src/assets/images/service_shaving_grooming_1797708057166.jpg',
  beauty: '/src/assets/images/service_beauty_skincare_1797708056711.jpg',
  nailsBrows: '/src/assets/images/service_nails_brows_1797708057487.jpg',
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    navLabel: 'Hair Styling',
    tagline: 'Cuts, silk finishes, braids, and vibrant color tailored to your texture.',
    headline: 'Effortless cuts, healthy shine, and styles that last all week.',
    description:
      'Whether you want a crisp trim, bouncy blowout, protective braiding, or custom color refresh, our stylists start every appointment with a quick texture check and end with practical home care advice.',
    heroImage: IMAGES.hairStyling,
    heroAlt: 'Stylist blow-drying glossy hair at a sunlit Saloon Glow styling station with blue hydrangeas',
    startingPrice: 4000,
    highlights: [
      'Personalized wash, cut, and finish for every hair texture',
      'Heat-protected blowouts, silk presses, and event waves',
      'Long-lasting knotless braids, twists, and neat parting',
      'Ammonia-gentle glossing and dimensional color blends',
    ],
    treatments: [
      {
        id: 'signature-cut-finish',
        name: 'Signature Haircut & Blowout',
        description: 'Relaxing scalp wash, precision cut shaped to your face, and smooth round-brush finish.',
        durationMin: 60,
        price: 8000,
        popular: true,
      },
      {
        id: 'silk-press-gloss',
        name: 'Silk Press & Shine Treatment',
        description: 'Hydrating steam mask followed by a lightweight, sleek press with zero heavy residue.',
        durationMin: 75,
        price: 12000,
        popular: true,
      },
      {
        id: 'knotless-braids',
        name: 'Medium Knotless Braids',
        description: 'Tension-free, neatly parted braids finished with soft ends and soothing scalp oil.',
        durationMin: 180,
        price: 18000,
      },
      {
        id: 'color-balayage',
        name: 'Full Color or Soft Balayage',
        description: 'Custom-mixed shade with bond protection to keep strands soft, glossy, and vibrant.',
        durationMin: 150,
        price: 25000,
      },
      {
        id: 'wash-and-wave',
        name: 'Luxury Wash & Event Styling',
        description: 'Deep cleanse, bouncy curls, sleek ponytail, or updo ready for weddings and celebrations.',
        durationMin: 50,
        price: 10000,
      },
      {
        id: 'express-trim',
        name: 'Clean Maintenance Trim',
        description: 'Dusting split ends and reshaping layers between full appointments.',
        durationMin: 30,
        price: 4000,
      },
    ],
    steps: [
      {
        number: '01',
        title: 'Quick consultation',
        description: 'Share inspiration photos or tell us how much time you spend styling each morning.',
      },
      {
        number: '02',
        title: 'Wash & precision work',
        description: 'Enjoy a warm scalp massage, protective prep, and calm, unhurried styling.',
      },
      {
        number: '03',
        title: 'Finish & upkeep notes',
        description: 'Walk out camera-ready with simple tips to stretch your style for days.',
      },
    ],
    careTips: [
      'Sleep on a satin pillowcase or bonnet to cut down friction and preserve gloss.',
      'Wait 48 hours after color services before shampooing with cool or lukewarm water.',
      'Apply a light heat protectant before any at-home blow-drying or flat-iron touchups.',
    ],
    faqs: [
      {
        question: 'Should I wash my hair before arriving?',
        answer: 'No need! Almost all Hair Styling appointments include a gentle salon wash and conditioning treatment. For braids, please arrive with detangled hair if you prefer to skip the wash.',
      },
      {
        question: 'Do you work with curly, coily, and straight hair?',
        answer: 'Yes. Every stylist on our team is trained across textured curls, protective braiding, relaxed hair, and fine straight strands.',
      },
      {
        question: 'Can I book a bridal or group styling morning?',
        answer: 'Absolutely. Reach out by calling 07034533489 or emailing saloonglow@gmail.com so we can reserve adjacent chairs for your party.',
      },
    ],
  },
  {
    id: 'shaving',
    name: 'Shaving & Grooming',
    navLabel: 'Shaving',
    tagline: 'Hot towel straight-razor shaves, sharp skin fades, and sculpted beard care.',
    headline: 'Close, comfortable shaves and crisp grooming done properly.',
    description:
      'Step into our spotless sapphire-chair barber zone for classic steamed-towel shaves, skin-smooth fades, and tailored beard conditioning that leaves skin calm instead of irritated.',
    heroImage: IMAGES.shaving,
    heroAlt: 'Barber performing a classic hot towel straight-razor shave in a sunlit modern blue-chair studio',
    startingPrice: 2000,
    highlights: [
      'Three-step hot towel shave with soothing eucalyptus steam',
      'Sharp fades, tapers, scissor crops, and clean necklines',
      'Beard sculpting, lineups, and botanical oil hydration',
      'Single-use blades and sanitized tools for every guest',
    ],
    treatments: [
      {
        id: 'hot-towel-shave',
        name: 'Classic Hot Towel Straight-Razor Shave',
        description: 'Warm lather, aromatic steam towels, close two-pass shave, and chilled balm finish.',
        durationMin: 40,
        price: 4000,
        popular: true,
      },
      {
        id: 'executive-cut-beard',
        name: 'Haircut, Skin Fade & Beard Sculpt',
        description: 'Precision fade or scissor cut paired with razor-edged beard shaping and steam towel.',
        durationMin: 60,
        price: 6000,
        popular: true,
      },
      {
        id: 'signature-barber-cut',
        name: 'Tailored Barber Haircut',
        description: 'Fade, taper, buzz, or textured crop with hot lather neck clean-up and light styling.',
        durationMin: 35,
        price: 3500,
      },
      {
        id: 'beard-lineup-care',
        name: 'Beard Trim & Oil Conditioning',
        description: 'Balanced length trim, crisp cheek and neck lineup, and nourishing cedarwood beard oil.',
        durationMin: 25,
        price: 2000,
      },
      {
        id: 'scalp-detox-shave',
        name: 'Smooth Head Shave & Scalp Refresh',
        description: 'Warm exfoliating prep, razor-smooth head shave, and cooling matte moisture finish.',
        durationMin: 35,
        price: 3000,
      },
      {
        id: 'grey-blending-tone',
        name: 'Natural Hair or Beard Blending',
        description: 'Subtle semi-permanent tone that softens greys with a natural, zero-harsh-line grow out.',
        durationMin: 40,
        price: 5500,
      },
    ],
    steps: [
      {
        number: '01',
        title: 'Warm towel prep',
        description: 'Steamed towels soften coarse hair and open pores to prevent razor drag or bumps.',
      },
      {
        number: '02',
        title: 'Precision shave & edge',
        description: 'Fresh blade work and careful symmetry along hairlines, cheeks, and sideburns.',
      },
      {
        number: '03',
        title: 'Cool compress & balm',
        description: 'A chilled towel closes pores followed by alcohol-free soothing moisturizer.',
      },
    ],
    careTips: [
      'Avoid exfoliating scrubs or heavy fragrance for 24 hours after a close straight-razor shave.',
      'Brush beard oils gently downward while skin is slightly damp after your shower.',
      'Book quick lineups every 2 weeks to keep fades and beard contours sharp.',
    ],
    faqs: [
      {
        question: 'I get razor bumps easily. Is a hot towel shave safe for me?',
        answer: 'Yes. Let your barber know before starting—we adjust blade angle, use gentle sensitive-skin lather, and finish with a calming cold towel and soothing balm.',
      },
      {
        question: 'Are blades replaced between customers?',
        answer: 'Always. Every straight-razor shave and lineup uses a brand-new, sealed single-use blade and sanitized clippers.',
      },
      {
        question: 'Do you accept walk-ins for quick trims?',
        answer: 'Walk-ins are welcome whenever a chair is open, though booking ahead guarantees your preferred time slot with zero wait.',
      },
    ],
  },
  {
    id: 'beauty',
    name: 'Beauty & Skincare',
    navLabel: 'Beauty',
    tagline: 'Brightening facials, deep hydration treatments, and soft radiant makeup.',
    headline: 'Calm, luminous skin care designed to refresh your natural glow.',
    description:
      'Take a genuine breather in our quiet daylight treatment suite. Each beauty session pairs gentle botanical skincare, lymphatic massage, and tailored event makeup without harsh stripping.',
    heroImage: IMAGES.beauty,
    heroAlt: 'Esthetician giving a gentle hydrating facial treatment in a bright calm salon suite with blue towels',
    startingPrice: 6000,
    highlights: [
      'Custom facials matched to dry, oily, sensitive, or combination skin',
      'Gentle enzyme brightening and cooling hydration masks',
      'Soft daytime, glam, and bridal makeup applications',
      'Relaxing facial contour massage and pore-refining steam',
    ],
    treatments: [
      {
        id: 'hydra-glow-facial',
        name: 'Signature Hydra-Glow Facial',
        description: 'Deep double cleanse, gentle steam exfoliation, hydrating serum infusion, and LED glow rest.',
        durationMin: 60,
        price: 18000,
        popular: true,
      },
      {
        id: 'deep-pore-clarity',
        name: 'Deep Pore Clarifying Facial',
        description: 'Balances oil, clears congestion gently, and calms redness with soothing blue-clay care.',
        durationMin: 55,
        price: 15000,
      },
      {
        id: 'soft-glam-makeup',
        name: 'Soft Glam Event Makeup',
        description: 'Breathable, long-wear complexion prep and custom eye/lip finish for photos and dinners.',
        durationMin: 60,
        price: 25000,
        popular: true,
      },
      {
        id: 'express-refresh-facial',
        name: 'Express Radiance Refresh',
        description: 'Quick lunchtime polish, cooling hydro-mask, and SPF finish for an instant pick-me-up.',
        durationMin: 30,
        price: 10000,
      },
      {
        id: 'lash-lift-tint',
        name: 'Natural Lash Lift & Tint',
        description: 'Lifts and defines your natural lashes with a soft curl that lasts 6 to 8 weeks.',
        durationMin: 45,
        price: 12000,
      },
      {
        id: 'brightening-eye-lip',
        name: 'Cooling Eye & Lip Renewal',
        description: 'Targeted peptide patches, gentle lip scrub, and moisture balm add-on or standalone.',
        durationMin: 25,
        price: 6000,
      },
    ],
    steps: [
      {
        number: '01',
        title: 'Skin check-in',
        description: 'We talk through sensitivities, goals, and your daily cleanser so every product fits.',
      },
      {
        number: '02',
        title: 'Relaxing treatment',
        description: 'Unwind with warm towels, gentle cleansing, calming massage, and targeted serums.',
      },
      {
        number: '03',
        title: 'Simple routine guide',
        description: 'Leave with hydrated skin and a clear morning/evening routine—never a sales pitch.',
      },
    ],
    careTips: [
      'Skip strong retinols or heavy exfoliating acids for 48 hours after a facial.',
      'Wear broad-spectrum SPF 30+ every morning to protect your fresh glow.',
      'Drink an extra glass of water after your appointment to support skin hydration.',
    ],
    faqs: [
      {
        question: 'Are your facial products friendly for sensitive skin?',
        answer: 'Yes. We carry fragrance-free, dermatologist-gentle cleansers and soothing hydrators and always customize the menu to your comfort.',
      },
      {
        question: 'How soon before a big event should I book a facial?',
        answer: 'For maximum radiance with zero redness, book your facial 4 to 7 days before your event, and your makeup the day of.',
      },
      {
        question: 'Can I combine a facial and hair appointment in one visit?',
        answer: 'Yes! Mention it in the booking notes or call 07034533489 and we will schedule both services smoothly back to back.',
      },
    ],
  },
  {
    id: 'nails-brows',
    name: 'Nails & Brows',
    navLabel: 'Nails & Brows',
    tagline: 'Chip-resistant gel manicures, spa pedicures, and neatly sculpted brows.',
    headline: 'Clean detail work for polished hands, rested feet, and balanced brows.',
    description:
      'From glossy everyday gel sets to soothing paraffin spa pedicures and natural brow shaping, our studio table is designed for unhurried care in a sparkling, welcoming setting.',
    heroImage: IMAGES.nailsBrows,
    heroAlt: 'Spotless white stone manicure counter with neatly lined blue and pearl nail polishes and blue stools',
    startingPrice: 2500,
    highlights: [
      'Hospital-grade tool sterilization between every appointment',
      'Builder gel, classic polish, and crisp minimal nail art',
      'Relaxing foot soak, smoothing care, and warm towel wrap',
      'Gentle brow mapping, waxing/tweezing, and natural tinting',
    ],
    treatments: [
      {
        id: 'gel-manicure',
        name: 'Signature Gel Manicure',
        description: 'Cuticle care, precise shaping, long-lasting gel color, and nourishing hand lotion.',
        durationMin: 45,
        price: 7000,
        popular: true,
      },
      {
        id: 'spa-pedicure',
        name: 'Blue Cloud Spa Pedicure',
        description: 'Warm soak, gentle exfoliation, callus smoothing, hydrating mask, massage, and polish.',
        durationMin: 60,
        price: 10000,
        popular: true,
      },
      {
        id: 'brow-shape-tint',
        name: 'Brow Mapping, Shape & Tint',
        description: 'Balanced framing customized to your bone structure with a soft, natural-looking tint.',
        durationMin: 30,
        price: 5000,
      },
      {
        id: 'minimal-nail-art',
        name: 'Gel Set with Minimal Nail Art',
        description: 'French tips, pearl chrome glaze, fine linework, or soft blue accent details.',
        durationMin: 60,
        price: 9000,
      },
      {
        id: 'clean-brow-wax',
        name: 'Clean Brow Shaping',
        description: 'Quick, gentle wax or tweeze finish to tidy arches without over-thinning.',
        durationMin: 20,
        price: 2500,
      },
      {
        id: 'mani-pedi-combo',
        name: 'Classic Mani + Pedi Glow Duo',
        description: 'Our most-loved hand and foot reset with relaxing massage and glossy finish.',
        durationMin: 90,
        price: 15000,
      },
    ],
    steps: [
      {
        number: '01',
        title: 'Choose your look',
        description: 'Browse our curated shelf of glossy blues, sheer neutrals, and timeless pearl shades.',
      },
      {
        number: '02',
        title: 'Gentle prep & detail',
        description: 'Unrushed cuticle work, clean shaping, and thin even coats cured for lasting wear.',
      },
      {
        number: '03',
        title: 'Moisture lock',
        description: 'Finished with cuticle oil, calming hand balm, and crisp smudge-free shine.',
      },
    ],
    careTips: [
      'Apply a drop of cuticle oil nightly to prevent lifting and keep nails flexible.',
      'Wear gloves when washing dishes or using household cleaners to double gel wear time.',
      'Avoid picking at peeling gel—book a quick gentle soak-off to protect your natural nail.',
    ],
    faqs: [
      {
        question: 'How long does your gel manicure last?',
        answer: 'Most clients enjoy clean, chip-free shine for 2 to 3 full weeks depending on daily hand use.',
      },
      {
        question: 'Do you remove old gel from another salon?',
        answer: 'Yes. Just add a note in the appointment form so we can set aside an extra 15 minutes for gentle soak-off removal.',
      },
      {
        question: 'Can I request custom nail colors or bridal French tips?',
        answer: 'Of course! Bring any reference image and Maya will match the shade and shape closely.',
      },
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-interior',
    src: IMAGES.heroSalon,
    alt: 'Sunlit main floor of Saloon Glow with plush royal blue styling chairs and arched brass mirrors',
    caption: 'Bright main floor & sunlit styling chairs',
    area: 'Main Lounge',
    route: 'home',
  },
  {
    id: 'g-styling',
    src: IMAGES.galleryStyling,
    alt: 'Hairstylist finishing a glossy sleek blowout on a smiling client seated in a blue chair',
    caption: 'Glossy blowouts & welcoming chair time',
    area: 'Hair Styling',
    route: 'hair-styling',
  },
  {
    id: 'g-shaving',
    src: IMAGES.shaving,
    alt: 'Classic hot towel shave preparation in our blue leather barber chair',
    caption: 'Classic steamed-towel straight-razor shaves',
    area: 'Shaving & Grooming',
    route: 'shaving',
  },
  {
    id: 'g-beauty',
    src: IMAGES.beauty,
    alt: 'Calm daylight beauty room with cerulean blue towels and skincare serums',
    caption: 'Quiet daylight facials & soothing skin care',
    area: 'Beauty & Skincare',
    route: 'beauty',
  },
  {
    id: 'g-nails',
    src: IMAGES.nailsBrows,
    alt: 'Clean marble manicure desk displaying blue, pearl, and neutral polishes',
    caption: 'Spotless nail bar & brow studio',
    area: 'Nails & Brows',
    route: 'nails-brows',
  },
  {
    id: 'g-tools',
    src: IMAGES.hairStyling,
    alt: 'Marble hair styling desk with ceramic brushes, blue bowls, and fresh hydrangeas',
    caption: 'Fresh tools & calm attention to detail',
    area: 'Hair Styling',
    route: 'hair-styling',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Amaka Okafor',
    service: 'Hair Styling',
    quote:
      'I walked in stressed about a wedding the next morning and left with the softest, bounciest blowout I have ever had. The blue lounge feels bright and instantly welcoming.',
  },
  {
    id: 't2',
    name: 'David Mensah',
    service: 'Shaving & Grooming',
    quote:
      'The hot towel shave is worth every minute. Zero razor burn, super crisp fade, and Tunde actually listens to how you like your beard shaped.',
  },
  {
    id: 't3',
    name: 'Hannah Adeyemi',
    service: 'Beauty & Skincare',
    quote:
      'My skin looked rested and luminous for days after the Hydra-Glow Facial. Everything is spotless, calm, and never rushed.',
  },
];
