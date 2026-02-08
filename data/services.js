const salonServices = [
  {
    category: "Combos",
    note: "These treatments must be done together to get the discount.",
    items: [
      {
        title: "Microblading or OmbreBrows and Aquarelle Lips",
        duration: "4 hours 30 mins",
        description: "Semi-permanent cosmetic tattooing technique used to enhance or restore features by implanting pigment into the upper layers of the skin. It’s often called permanent makeup (PMU), though it fades over time. The color fades gradually as skin regenerates. Last up to 3 years. A top up is required.",
        price: "£490"
      },
      {
        title: "Lash Lift and Brow Lamination (tint optional)",
        duration: "1 hour 15 mins",
        description: "Transform your look with fuller, lifted brows and beautifully curled lashes. This combo treatment smooths and sets brows for a thicker, more defined appearance, perfect for sparse or uneven hair. Lashes are gently lifted to open up your eyes, making them look longer and more awake. Enjoy results that last up to 6–8 weeks with minimal maintenance. Just avoid water or steam for 24 hours after your visit.",
        price: "£85"
      }
    ]
  },
  {
    category: "Allergy Patch Test",
    items: [
      {
        title: "Lash extension patch test",
        duration: "15 mins",
        description: "Ensure your comfort and safety with a simple patch test, where 1–3 lash extensions are applied to each eye using a small amount of adhesive. This helps identify possible reactions like redness, swelling, itching, or watery eyes. Testing is done at least 48 hours before your appointment, as reactions can be delayed. Ideal for first-time clients, those with sensitivities, or anyone returning after a break. While a patch test reduces risk, it cannot guarantee you won’t develop an allergy over time.",
        price: "£6"
      },
      {
        title: "Tint/Henna brows patch test",
        duration: "15 mins",
        description: "Ensure your safety with a simple patch test before your henna brow treatment. A small amount of henna is applied to the skin and monitored for up to 48 hours to check for allergic reactions like redness, itching, or swelling. This step helps prevent discomfort and ensures the henna is suitable for you. A patch test reduces risk but does not guarantee zero reaction.",
        price: "£6"
      }
    ]
  },
  {
    category: "Lashes",
    note: "Please come with your lashes free of makeup or mascara. If you have old lashes book for a removal and bath too. Infills must have at least 50% of extensions remaining. Lashes have a 24-hours guarantee.",
    items: [
      {
        title: "LVL Lash Lift (tint optional)",
        duration: "1 hour",
        description: "Wake up to beautifully curled lashes that look longer and more defined. A lash lift enhances your natural lashes by lifting and curling them from the root, creating an open, eye-catching look. Perfect for those with straight or downward-growing lashes or anyone seeking a low-maintenance alternative to extensions. Results last 6–8 weeks, with no mascara or lash curler needed. Just avoid water and steam for 24 hours after treatment.",
        price: "£50"
      },
      {
        title: "Lash Tinting",
        duration: "30 mins",
        description: "Wake up with effortlessly defined lashes that look fuller and darker—no mascara needed. Lash tinting enhances your natural lashes from root to tip, giving a mascara-like effect that lasts 3–6 weeks. Ideal for those with lighter lashes, active lifestyles, or anyone seeking a low-maintenance beauty routine. Pair with a lash lift or brow tint for even more impact. Patch test recommended for sensitive eyes. Avoid water, steam, and eye makeup for 24 hours after treatment. This service does not add length or curl like extensions or lifts.",
        price: "£20"
      },
      {
        title: "Lash Removal and Bathing",
        duration: "20 mins",
        description: "Experience gentle care for your lashes with safe, professional removal of extensions using specialized products that protect your natural lashes. Follow up with a deep lash bath to cleanse away makeup and buildup, keeping your lashes healthy, fresh, and irritation-free.",
        price: "£15"
      },
      {
        title: "Classics Natural New Full Set",
        duration: "1 hour 45 mins",
        description: "Enjoy softly enhanced lashes that brighten and define your eyes without looking overdone. Classic extensions are applied one by one for a subtle, elegant result—think a natural, mascara-like boost perfect for daily wear. Lightweight and comfortable, this set is ideal for first-timers or anyone seeking effortless beauty. Application takes about 60–90 minutes and results last 2–4 weeks, with recommended fills every 2–3 weeks.",
        price: "£60"
      },
      {
        title: "Classic Natural Infills (every 2/3 weeks only)",
        duration: "1 hour 15 mins",
        description: "Keep your lash extensions looking fresh, full, and beautifully natural between sets. This maintenance session replaces only lashes that have naturally shed, preserving the classic 1:1 ratio for an even and seamless look. Recommended every 2–3 weeks to prevent gaps and maintain your desired length or curl, all while keeping your lashes effortlessly flawless.",
        price: "£40"
      },
      {
        title: "Hybrid Mix New Full Set",
        duration: "2 hours",
        description: "Experience a soft, textured lash look that blends classic and volume extensions for a natural glam finish. Hybrid lashes offer more fullness and dimension than classics while staying lighter than full volume sets. Enjoy a fluffy, everyday style with a touch of drama. Application takes 90–120 minutes and results last 2–4 weeks, with recommended fills every 2–3 weeks.",
        price: "£70"
      },
      {
        title: "Hybrid Mix Infill (every 2/3 weeks only)",
        duration: "1 hour 30 mins",
        description: "Refresh your hybrid lash set and keep your eyes looking full and flawless. This infill service replaces only the extensions that have naturally shed, maintaining your signature mix of classic and volume lashes. Scheduled every 2–3 weeks, it prevents gaps and unevenness, so your lashes stay textured, fresh, and beautiful. Curl, length, or density can be adjusted slightly to suit your style.",
        price: "£50"
      },
      {
        title: "Russian Volume New Full Set",
        duration: "2 hours 15 mins",
        description: "Achieve a bold, glamorous look with ultra-fine Russian Volume lashes. Multiple lightweight extensions are fanned and applied to each natural lash, creating a luxurious, full, and fluffy effect that stands out. Perfect for clients seeking dramatic, high-impact lashes, adding length, curl, and volume for a true full-glam result. Application takes 2–3 hours and lasts 2–4 weeks, with infills recommended every 2–3 weeks. Ideal for those with healthy natural lashes wanting statement-worthy eyes.",
        price: "£80"
      },
      {
        title: "Russian Volume Infills (every 2/3 weeks only)",
        duration: "1 hour 45 mins",
        description: "Keep your lashes looking lush, fluffy, and full with a Russian Volume infill session. Designed to replace extensions lost through natural shedding, this service maintains the dramatic effect of your original set by refreshing volume fans and ensuring uniform density. Infills are ideal every 2–3 weeks to prevent gaps, preserve your chosen style, and keep lashes looking flawless.",
        price: "£60"
      }
    ]
  },
  {
    category: "Waxing",
    note: "Depilation using hot wax.",
    items: [
      { title: "Brows", duration: "10 mins", description: "", price: "£10" },
      { title: "Upper Lip", duration: "10 mins", description: "", price: "£5" },
      { title: "Nose wax", duration: "10 mins", description: "", price: "£5" },
      { title: "Underarms", duration: "15 mins", description: "", price: "£15" },
      { title: "Full Face", duration: "45 mins", description: "", price: "£40" },
      { title: "Forehead", duration: "10 mins", description: "", price: "£6" },
      { title: "Sideburns", duration: "10 mins", description: "", price: "£8" },
      { title: "Neck", duration: "20 mins", description: "", price: "£8" },
      { title: "Chin", duration: "10 mins", description: "", price: "£5" },
      { title: "Half Leg", duration: "30 mins", description: "", price: "£30" },
      { title: "Full Leg", duration: "45 mins", description: "", price: "£40" },
      { title: "Half Arm", duration: "15 mins", description: "", price: "£20" },
      { title: "Hollywood & Bum Strip", duration: "1 hour", description: "", price: "£50" },
      { title: "Bikini Line", duration: "40 mins", description: "", price: "£30" }
    ]
  },
  {
    category: "Botox",
    note: "Please arrive 20 minutes before your appointment time to have the numbing cream applied.",
    items: [
      {
        title: "1 Area Anti-Wrinkles",
        duration: "45 mins",
        description: "Reveal smoother, more youthful-looking skin with targeted muscle relaxation. This treatment uses a purified neurotoxin in small, controlled doses to soften lines and wrinkles, such as forehead lines, frown lines, and crow’s feet. Effects appear within a week and last 3–6 months, with minimal downtime.",
        price: "£95"
      },
      {
        title: "3 Areas Anti-Wrinkles",
        duration: "45 mins",
        description: "Reveal smoother, more youthful-looking skin with targeted muscle relaxation. This treatment uses a purified neurotoxin in small, controlled doses to soften lines and wrinkles, such as forehead lines, frown lines, and crow’s feet. Effects appear within a week and last 3–6 months, with minimal downtime.",
        price: "£270"
      },
      {
        title: "Masseter",
        duration: "45 mins",
        description: "Reveal a slimmer, more contoured jawline and ease jaw tension with this targeted Botox treatment. By gently relaxing the masseter muscles, this procedure can enhance facial shape, reduce teeth grinding, and ease discomfort. Notice results within 1–2 weeks, with full effects in 6–8 weeks that typically last 3–6 months. Mild swelling or bruising may occur.",
        price: "£200"
      }
    ]
  },
  {
    category: "Fillers",
    note: "Please arrive 20 minutes before your appointment time to have the numbing cream applied. If you need fillers somewhere else, please send us a message through WhatsApp.",
    items: [
      {
        title: "Skin Booster",
        duration: "1 hour 15 mins",
        description: "Experience a fresh, luminous complexion with this gentle treatment that deeply hydrates and revitalizes your skin. Skin boosters use tiny injections to enhance texture, elasticity, and radiance. Suitable for the face, neck, hands, or décolletage, they help reduce fine lines and add a subtle glow. Results appear in 1–2 weeks and can last up to a year, with multiple sessions often recommended for best results. Perfect for those seeking natural rejuvenation and early age prevention.",
        price: "£150"
      },
      {
        title: "Non Surgical Rhinoplasty (Nose Job)",
        duration: "1 hour 30 mins",
        description: "Transform your profile instantly with a non-surgical approach to nose enhancement. Using hyaluronic acid fillers, this procedure smooths bumps, refines the nasal tip, and improves symmetry without incisions or downtime. Ideal for subtle changes, results appear immediately and last 12–18 months. Perfect for those seeking minor corrections without surgery.",
        price: "£250"
      },
      {
        title: "Russian Lip Filler",
        duration: "1 hour 30 mins",
        description: "Experience a beautifully contoured pout with this advanced filler technique that shapes lips into a defined, heart-like form. Strategic injections enhance the Cupid’s bow, lift the upper lip, and create balanced fullness with natural symmetry. Results are immediate and typically last 9–18 months. Mild swelling or bruising may occur and touch-ups help maintain your look.",
        price: "£250"
      },
      {
        title: "0.5ml Lip Filler",
        duration: "1 hour",
        description: "Experience a subtle boost with 0.5 ml lip filler, perfect for those seeking gentle volume and natural-looking enhancement. This treatment refines lip shape, definition, and symmetry—ideal for first-timers or anyone preferring soft, balanced results. Effects typically last 9–18 months. Mild swelling or tenderness may occur but usually settles within days.",
        price: "£145"
      },
      {
        title: "1.1ml Lip Filler",
        duration: "1 hour",
        description: "Achieve fuller, more defined lips with a 1.1 ml lip filler treatment. This moderate-to-full volume enhances shape, symmetry, and the Cupid’s bow for a noticeable yet balanced look. Results typically last 9–18 months. Temporary swelling or bruising may occur.",
        price: "£195"
      },
      {
        title: "Chin",
        duration: "1 hour",
        description: "Experience instant enhancement and improved facial harmony with this non-surgical treatment. Chin filler uses hyaluronic acid-based dermal fillers to add volume, correct asymmetry, and smooth out wrinkles or dimples in the chin area. Perfect for those wanting a more defined jawline or balanced profile, results are visible right away and typically last 12–18 months. Mild side effects like swelling or tenderness that resolve quickly.",
        price: "£160"
      },
      {
        title: "Cheeks",
        duration: "1 hour 30 mins",
        description: "Achieve a naturally lifted and sculpted look with this non-surgical cheek enhancement. Dermal fillers are expertly injected to restore lost volume, lift sagging skin, and define your cheekbones for a youthful, refreshed appearance. Results are immediate and typically last 12–24 months. Suitable for those wanting a subtle lift, improved facial contours, or a boost in symmetry. Side effects are usually mild, such as swelling or tenderness.",
        price: "£200"
      },
      {
        title: "Jawline",
        duration: "1 hour 30 mins",
        description: "Achieve a sharper, more defined jawline with this non-surgical filler treatment. Dermal filler is carefully injected to enhance facial symmetry, contour the jaw, and reduce the look of sagging jowls. Results are immediate and can last 12–24 months, making it ideal for those seeking subtle yet noticeable definition. Mild swelling or tenderness may occur.",
        price: "£250"
      },
      {
        title: "Tear Trough",
        duration: "1 hour",
        description: "Refresh tired eyes with a gentle, non-surgical treatment that adds volume and smooths under-eye hollows. Tear trough filler uses hyaluronic acid to reduce dark circles and create a brighter, more rested appearance. Results are immediate and last 9–12 months, with minimal downtime. This treatment is ideal for those seeking subtle rejuvenation. Temporary swelling or bruising may occur.",
        price: "£180"
      },
      {
        title: "Nasolabial Fold",
        duration: "1 hour",
        description: "Smooth away smile lines and restore youthful contours with targeted dermal fillers. Hyaluronic acid is gently injected to soften deep creases from nose to mouth, adding volume and support for a refreshed, natural look. Results appear instantly and can last 9–18 months. Mild swelling or bruising may occur.",
        price: "£160"
      },
      {
        title: "Filler Dissolving",
        duration: "1 hour",
        description: "Worried about your filler results or experiencing unwanted effects? Filler dissolving uses hyaluronidase to safely break down hyaluronic acid fillers in areas like lips, cheeks, or under-eyes. The process is quick, with results often visible in hours to a couple of days. Ideal for correcting asymmetry, overfilling, or complications. Mild redness or swelling may occur.",
        price: "£130"
      }
    ]
  },
  {
    category: "Brows",
    note: "Please arrive 20 minutes before your appointment time to have the numbing cream applied.",
    items: [
      {
        title: "Microblading (1 top up included)",
        duration: "2 hours 15 mins",
        description: "Transform your brows with this semi-permanent technique, designed to create natural, hair-like strokes for a fuller, more defined look. Manual technique (not a machine) uses a tiny handheld blade with fine needles. Pigment is placed just under the skin to mimic real brow hairs. Perfect for those with thin, patchy, or uneven brows seeking a fluffy finish that lasts 1–3 years. Includes a touch-up at 6–8 weeks. Healing takes about 4 weeks.",
        price: "£250"
      },
      {
        title: "Powder Brows (1 top up included)",
        duration: "2 hours 30 mins",
        description: "Done with a digital machine (not a blade). Uses tiny dots of pigment layered into the skin to achieve beautifully defined brows with a soft, powdered finish that mimics makeup. Ideal for all skin types, especially oily or mature skin. Lasts 1–3 years with a touch-up at 6–8 weeks. Expect a short healing phase with color softening. Healing takes about 4 weeks.",
        price: "£300"
      },
      {
        title: "Combination Brows (Microblading and Powder Brows, 1 top up included)",
        duration: "3 hours",
        description: "Experience beautifully balanced brows that combine delicate hair-like strokes with a softly shaded finish for a natural yet defined look. Microblading is applied at the front and powder shading through the middle and tail, creating fullness and symmetry without looking flat. Ideal for sparse or uneven brows, oily or combination skin, or anyone wanting a polished, makeup-ready result lasting 1–3 years. Includes a touch-up at 6–8 weeks. Healing takes about 4 weeks.",
        price: "£350"
      },
      {
        title: "1 Session Top Up Micropigmentation",
        duration: "2 hours",
        description: "Application for annual touch-up clients only. Experience a single session of semi-permanent pigment expertly applied to enhance your natural features, such as brows, eyeliner, or lips. Includes consultation, numbing for comfort, and immediate results that soften as you heal. Healing takes 7–14 days. Results typically last 1–3 years.",
        price: "£165"
      },
      {
        title: "Brow tint and depilation",
        duration: "1 hour",
        description: "Transform your brows with expertly applied tint and precise depilation. Tinting darkens and defines, making brows appear fuller and more polished. Depilation shapes brows through waxing and tweezing for a look that lasts.",
        price: "£30"
      },
      {
        title: "HennaBrows and depilation",
        duration: "1 hour",
        description: "Enhance your brows with HennaBrows, a plant-based semi-permanent dye that stains both hairs and skin underneath for a fuller look. Results last 3–6 weeks on hairs and up to 14 days on skin. Depilation removes stray hairs for a clean, defined shape.",
        price: "£40"
      },
      {
        title: "Brow Lamination (tint and depilation optional)",
        duration: "1 hour",
        description: "Achieve fuller, perfectly set brows with a treatment that smooths, straightens, and lifts each hair for a thick, defined look. Creates a brushed-up, feathered effect that lasts 4–8 weeks. Easy maintenance with simple brushing and moisturizing.",
        price: "£50"
      }
    ]
  },
  {
    category: "Lips and Eyeliner Micropigmentation",
    note: "Please arrive 20 minutes before your appointment time to have the numbing cream applied.",
    items: [
      {
        title: "Aquarelle Lips (1 top up included)",
        duration: "3 hours",
        description: "Experience a soft, watercolor-like tint that enhances your natural lip tone without harsh lines or bold color. Adds a fresh, healthy glow, improves symmetry, and creates a diffused, stained look that lasts 1–3 years. Includes a touch-up at 6–8 weeks. Healing takes about 4 weeks.",
        price: "£300"
      },
      {
        title: "Lip Liner (1 top up included)",
        duration: "2 hours",
        description: "Enhance your natural beauty with expertly defined, balanced lips. Lip liner creates crisp edges, corrects asymmetry, and boosts color intensity. Lasts 1–3 years with a touch-up at 6–8 weeks. Healing takes about 4 weeks.",
        price: "£200"
      },
      {
        title: "Top Eyeliner (1 top up included)",
        duration: "3 hours",
        description: "Enhance your eyes with expertly applied top eyeliner along the upper lash line. Defines eyes, makes lashes look fuller, and can be subtle or dramatic. Long-lasting, smudge-proof results, lasting 1–3 years with one top-up at 6–8 weeks. Healing takes about 4 weeks.",
        price: "£250"
      },
      {
        title: "Bottom Eyeliner (1 top up included)",
        duration: "2 hours 30 mins",
        description: "Bring subtle definition or bold drama to your eyes with expertly applied bottom eyeliner. Enhances the lower lash line, making eyes appear bigger, brighter, or more expressive. Lasts 1–3 years with a top-up at 6–8 weeks. Healing takes about 4 weeks.",
        price: "£200"
      }
    ]
  },
  {
    category: "Facials",
    note: "For Microneedling please arrive 20 minutes before your appointment time to have the numbing cream applied.",
    items: [
      {
        title: "Microneedling 1 session",
        duration: "1 hour 45 mins",
        description: "Stimulates collagen production for smoother, firmer, youthful-looking skin. Reduces scars, wrinkles, and large pores by promoting natural healing. Sterile, precision device creates micro-punctures, initiating skin rejuvenation. Ideal for all skin types. Includes a complimentary retouch. Safe, minimally invasive, with little downtime.",
        price: "£140"
      },
      {
        title: "Microneedling 3 sessions",
        duration: "1 hour 45 mins",
        description: "Minimally invasive treatment boosting natural collagen. Reduces fine lines, acne scars, and uneven texture. Each session lasts 30–60 minutes. Visible improvement after a series of treatments.",
        price: "£370"
      },
      {
        title: "Hydrofacial",
        duration: "2 hours",
        description: "Advanced spiral cleansing purifies the stratum corneum and hair follicles. Opens pores, enhances absorption of nourishing essences, shrinks pores, soothes irritation, and repairs damaged skin. Radio frequency and vibrations promote collagen renewal, smooth wrinkles, and tighten skin. Deep hydration, improves elasticity, balances oil and moisture, targeting acne and sensitivity. Gentle, noninvasive.",
        price: "£110"
      },
      {
        title: "Deep Facial Cleansing",
        duration: "1 hour 30 mins",
        description: "Professional deep facial cleansing targets clogged pores, oil, and blackheads using cleansing, exfoliation, steam, extractions, and soothing mask. Ideal for oily, combination, or acne-prone skin. Leaves complexion fresh and healthy.",
        price: "£80"
      }
    ]
  },
  {
    category: "Mesotherapy",
    items: [
      {
        title: "Fat Dissolving (Lemon Bottle 6 sessions)",
        duration: "1 hour",
        description: "Non-surgical injectable treatment targeting small, stubborn fat pockets. Ideal for double chin, jawline, abdomen, or arms. Gradually dissolves fat cells naturally eliminated by the body. 3–6 sessions recommended for optimal results.",
        price: "£550"
      },
      {
        title: "Fat Dissolving (Lemon Bottle) small area",
        duration: "45 mins",
        description: "Non-surgical injectable treatment for small fat pockets. Gradually dissolves fat cells naturally eliminated by the body. Suitable for gentle, non-invasive fat reduction. 3–6 sessions recommended for optimal results.",
        price: "£90"
      },
      {
        title: "Fat Dissolving (Lemon Bottle) large area",
        duration: "1 hour",
        description: "Non-surgical injectable treatment for larger fat pockets. Gradually dissolves fat cells naturally eliminated by the body. Suitable for gentle, non-invasive fat reduction. 3–6 sessions recommended for optimal results.",
        price: "£130"
      },
      {
        title: "Platelet-Rich Plasma (PRP) (facial/hair)",
        duration: "2 hours",
        description: "Non-surgical rejuvenation using your own blood's healing power. PRP is separated from a small blood sample, then injected to boost collagen, refresh skin, and encourage hair growth. Ideal for brighter complexion, reduced fine lines, or fuller hair.",
        price: "£150"
      }
    ]
  },
  {
    category: "Fibroblast Therapy",
    note: "Please arrive 20 minutes before your appointment time to have the numbing cream applied.",
    items: [
      {
        title: "Upper or Lower Eyes",
        duration: "2 hours 30 mins",
        description: "Gentle, non-surgical treatment for firmer, younger-looking skin. Plasma fibroblast therapy stimulates collagen and elastin, lifting eyelids, smoothing wrinkles, and improving skin texture. Numbing cream ensures comfort.",
        price: "£300"
      }
    ]
  },
  {
    category: "Skin Tag Removal",
    items: [
      {
        title: "Single Skin Tag or Milia",
        duration: "1 hour",
        description: "Quick, minimally invasive removal of small, benign growths like skin tags or milia for a smoother look. Common methods include cryotherapy, excision, or gentle extraction.",
        price: "£70"
      },
      {
        title: "Multiple Skin Tag or Milia",
        duration: "1 hour 30 mins",
        description: "Safe, painless removal of multiple skin tags or milia using minimally invasive techniques. Gentle extraction ensures minimal downtime and swift healing. Each treatment is personalised with aftercare instructions for best results.",
        price: "£130"
      }
    ]
  }
];


export default salonServices;