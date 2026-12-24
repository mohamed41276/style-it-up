const SALON_PHONE = "212663633000";
const SALON_ADDRESS = "Avenue Abraham Ben Zedane 62, 80070 Agadir";
const WHATSAPP_ONLY_BOOKING = true;
const TIME_SLOTS = [
  "10:00", "11:00", "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"
];

const copy = {
  fr: {
    skip_content: "Aller au contenu",
    nav_univers: "Univers",
    nav_services: "Prestations",
    nav_gallery: "Galerie",
    nav_infos: "Infos",
    nav_contact: "Contact",
    book_short: "Réserver",
    hero_tag: "100% Femme · Agadir",
    hero_title: "Votre parenthèse beauté, rien qu'à vous.",
    hero_text: "Un salon 100% féminin à Agadir, avenue Abraham Ben Zedane, dédié à la coiffure, aux ongles et aux soins beauté.",
    hero_visual: "Féminin · Agadir",
    image_real: "Salon Style It Up · Agadir",
    open_now: "Ouvert · ferme à 00h00",
    closed_now: "Fermé · ouvre à 10h00",
    view_tariffs: "Voir les tarifs",
    daily: "Tous les jours",
    univers: "univers de soins",
    signature: "le pack signature",
    services_count: "prestations & packs",
    univers_kicker: "Nos univers",
    univers_title: "La beauté, selon vos envies.",
    univers_intro: "Des prestations pour prendre soin de vous, de la tête aux ongles.",
    service_hair: "Coiffure & cheveux",
    service_hair_text: "Brushing, coupe, coloration et soins capillaires.",
    service_nails: "Onglerie",
    service_nails_text: "Manucure, pédicure, vernis permanent et nail art.",
    service_beauty: "Esthétique",
    service_beauty_text: "Soins visage, épilation, cils et sourcils.",
    service_japanese_manicure: "Manucure japonaise",
    service_japanese_manicure_text: "Une manucure douce pour des ongles naturellement brillants.",
    service_makeup: "Maquillage",
    service_makeup_text: "Maquillage de jour, de soirée ou de mariée.",
    service_packs: "Packs beauté",
    service_packs_text: "Des formules beauté à découvrir selon vos envies.",
    service_discover: "Découvrir les tarifs",
    menu_kicker: "Prestations & tarifs",
    menu_title: "Chaque soin, à son tarif.",
    menu_intro: "Cliquez sur une prestation pour l'ajouter directement à votre réservation.",
    search_label: "Rechercher une prestation",
    search_placeholder: "Rechercher un soin…",
    no_results: "Aucune prestation trouvée pour cette recherche.",
    book_this_service: "Réserver",
    selected_service: "Ajouté",
    add_to_booking: "Ajouter à la réservation",
    continue_booking: "Continuer →",
    selected_count: "{n} service(s) choisi(s)",
    experience_kicker: "L'expérience Style It Up",
    experience_title: "Un espace beauté dédié aux femmes.",
    experience_text: "Coiffure, onglerie, esthétique et maquillage : retrouvez vos essentiels beauté dans un seul lieu à Agadir.",
    experience_stamp: "BEAUTÉ · AGADIR",
    women_only: "100% féminin",
    six_univers: "6 univers de soins",
    daily_hours: "Tous les jours · 10h–00h",
    visit_us: "Préparer ma visite",
    gallery_kicker: "Le salon",
    gallery_title: "Découvrez notre espace.",
    image_note: "Photos réelles du salon Style It Up à Agadir.",
    maps_photos: "Voir les photos sur Google Maps",
    reviews_kicker: "Avis clientes",
    reviews_title: "Elles en parlent mieux que nous.",
    reviews_cta: "Voir les avis sur Google",
    practical: "Infos pratiques",
    visit: "Venir au salon.",
    address: "Adresse",
    copy_address: "Copier l'adresse",
    address_copied: "Adresse copiée !",
    hours: "Horaires",
    hours_value: "Tous les jours, 10h00–00h00",
    phone: "Téléphone",
    social: "Réseaux",
    maps: "Itinéraire sur Google Maps",
    contact_kicker: "Rendez-vous",
    appointment: "Prenez rendez-vous.",
    appointment_text: "Par téléphone ou WhatsApp — l'équipe répond vite.",
    book: "Demander un rendez-vous",
    footer_tagline: "Un espace beauté 100% féminin à Agadir.",
    footer_nav: "Navigation",
    footer_visit: "Visiter",
    footer_contact: "Contact",
    staff_space: "Espace équipe",
    modal_kicker: "Rendez-vous",
    name: "Nom complet",
    services_label: "Prestations souhaitées",
    choose_service: "Choisir une prestation…",
    add_service: "+ Ajouter",
    date: "Date",
    time: "Heure",
    booked_label: "Complet",
    past_label: "Passé",
    slots_checking: "Vérification des disponibilités…",
    slots_available: "Toutes les heures affichées sont disponibles.",
    slots_taken_count: "{n} créneau(x) déjà réservé(s) ce jour.",
    slots_full: "Tous les créneaux sont réservés pour cette date. Essayez un autre jour.",
    slots_past: "Les créneaux d'aujourd'hui sont passés. Choisissez une autre date.",
    notes_label: "Note (optionnel)",
    notes_placeholder: "Préférence de coiffeuse, occasion, question…",
    confirm_booking: "Confirmer le rendez-vous",
    send_whatsapp: "Envoyer sur WhatsApp",
    send_whatsapp_confirm: "Confirmer aussi sur WhatsApp",
    mode_online: "Réservation enregistrée en ligne avec option de confirmation WhatsApp.",
    mode_whatsapp: "La demande s'ouvrira directement dans WhatsApp.",
    saving: "Enregistrement en cours…",
    opening_wa: "Ouverture de WhatsApp…",
    popup_fallback: "Si WhatsApp ne s'ouvre pas automatiquement :",
    open_wa_link: "Ouvrir WhatsApp ici",
    err_name: "Veuillez saisir votre nom complet.",
    err_phone: "Veuillez saisir un numéro de téléphone valide.",
    err_service: "Veuillez ajouter au moins une prestation.",
    err_date: "Veuillez choisir une date valide (aujourd'hui ou plus tard).",
    err_slot_taken: "Ce créneau vient d'être réservé. Choisissez une autre heure.",
    err_slot_past: "Ce créneau est déjà passé. Choisissez une autre heure ou un autre jour.",
    err_generic: "Impossible d'enregistrer en ligne. Envoyez votre demande via WhatsApp.",
    booking_saved_title: "Demande enregistrée !",
    ref_prefix: "Référence",
    estimate_label: "Estimation",
    from_prefix: "Dès",
    on_consultation: "Sur devis",
    close: "Fermer",
    menu_open_aria: "Ouvrir le menu",
    menu_close_aria: "Fermer le menu",
    wa_aria: "Contacter le salon sur WhatsApp",
    prev_image: "Image précédente",
    next_image: "Image suivante",
    group_facials: "Soins visage",
    group_waxing: "Épilation",
    group_lashes: "Cils",
    group_brows: "Sourcils",
    group_other: "Autres soins"
  },
  en: {
    skip_content: "Skip to content",
    nav_univers: "Universes",
    nav_services: "Services",
    nav_gallery: "Gallery",
    nav_infos: "Info",
    nav_contact: "Contact",
    book_short: "Book",
    hero_tag: "100% Women · Agadir",
    hero_title: "A beauty moment, just for you.",
    hero_text: "A women-only salon in Agadir on Avenue Abraham Ben Zedane, dedicated to hair, nails and beauty treatments.",
    hero_visual: "Women only · Agadir",
    image_real: "Style It Up Salon · Agadir",
    open_now: "Open · closes at midnight",
    closed_now: "Closed · opens at 10:00",
    view_tariffs: "View menu",
    daily: "Every day",
    univers: "beauty universes",
    signature: "signature pack",
    services_count: "treatments & packs",
    univers_kicker: "Our services",
    univers_title: "Beauty, your way.",
    univers_intro: "Thoughtful care from head to fingertips.",
    service_hair: "Hair & styling",
    service_hair_text: "Blow-dries, cuts, colour and hair treatments.",
    service_nails: "Nail care",
    service_nails_text: "Manicures, pedicures, permanent polish and nail art.",
    service_beauty: "Beauty treatments",
    service_beauty_text: "Facials, waxing, lashes and brows.",
    service_japanese_manicure: "Japanese manicure",
    service_japanese_manicure_text: "A gentle manicure for naturally glossy nails.",
    service_makeup: "Makeup",
    service_makeup_text: "Day, evening and bridal makeup.",
    service_packs: "Beauty packages",
    service_packs_text: "Beauty packages to suit your needs.",
    service_discover: "Explore prices",
    menu_kicker: "Services & prices",
    menu_title: "Every treatment, clearly priced.",
    menu_intro: "Click any treatment to add it straight to your booking request.",
    search_label: "Search services",
    search_placeholder: "Search a treatment…",
    no_results: "No treatments match your search.",
    book_this_service: "Book",
    selected_service: "Added",
    add_to_booking: "Add to booking",
    continue_booking: "Continue →",
    selected_count: "{n} service(s) selected",
    experience_kicker: "The Style It Up experience",
    experience_title: "A beauty space made for women.",
    experience_text: "Hair, nails, beauty treatments and makeup: find your beauty essentials in one place in Agadir.",
    experience_stamp: "BEAUTY · AGADIR",
    women_only: "Women only",
    six_univers: "6 beauty categories",
    daily_hours: "Daily · 10am–midnight",
    visit_us: "Plan your visit",
    gallery_kicker: "The salon",
    gallery_title: "Explore our space.",
    image_note: "Real photos of Style It Up Salon in Agadir.",
    maps_photos: "View photos on Google Maps",
    reviews_kicker: "Client reviews",
    reviews_title: "What our clients say.",
    reviews_cta: "See reviews on Google",
    practical: "Practical info",
    visit: "Find us.",
    address: "Address",
    copy_address: "Copy address",
    address_copied: "Address copied!",
    hours: "Hours",
    hours_value: "Every day, 10:00–00:00",
    phone: "Phone",
    social: "Social",
    maps: "Directions on Google Maps",
    contact_kicker: "Booking",
    appointment: "Book an appointment.",
    appointment_text: "By phone or WhatsApp — the team replies quickly.",
    book: "Request an appointment",
    footer_tagline: "A women-only beauty space in Agadir.",
    footer_nav: "Navigation",
    footer_visit: "Visit us",
    footer_contact: "Contact",
    staff_space: "Staff portal",
    modal_kicker: "Appointment",
    name: "Full name",
    services_label: "Selected treatments",
    choose_service: "Choose a treatment…",
    add_service: "+ Add",
    date: "Date",
    time: "Time",
    booked_label: "Booked",
    past_label: "Past",
    slots_checking: "Checking availability…",
    slots_available: "All listed times are available.",
    slots_taken_count: "{n} time slot(s) already booked on this date.",
    slots_full: "All time slots are booked on this date. Please pick another day.",
    slots_past: "All of today's time slots have passed. Please pick another day.",
    notes_label: "Note (optional)",
    notes_placeholder: "Stylist preference, occasion, question…",
    confirm_booking: "Confirm booking",
    send_whatsapp: "Send via WhatsApp",
    send_whatsapp_confirm: "Also confirm on WhatsApp",
    mode_online: "Saved online with an optional WhatsApp confirmation.",
    mode_whatsapp: "Your request will open directly in WhatsApp.",
    saving: "Saving appointment…",
    opening_wa: "Opening WhatsApp…",
    popup_fallback: "If WhatsApp did not open automatically:",
    open_wa_link: "Open WhatsApp here",
    err_name: "Please enter your full name.",
    err_phone: "Please enter a valid phone number.",
    err_service: "Please select at least one treatment.",
    err_date: "Please choose today or a future date.",
    err_slot_taken: "That time slot was just booked. Please choose another hour.",
    err_slot_past: "That time slot has already passed. Please choose another hour or day.",
    err_generic: "Online booking failed. Send your request via WhatsApp below.",
    booking_saved_title: "Booking saved!",
    ref_prefix: "Reference",
    estimate_label: "Estimate",
    from_prefix: "From",
    on_consultation: "On consultation",
    close: "Close",
    menu_open_aria: "Open menu",
    menu_close_aria: "Close menu",
    wa_aria: "Contact the salon on WhatsApp",
    prev_image: "Previous image",
    next_image: "Next image",
    group_facials: "Facials",
    group_waxing: "Waxing",
    group_lashes: "Lashes",
    group_brows: "Brows",
    group_other: "Other treatments"
  },
  ar: {
    skip_content: "الانتقال إلى المحتوى",
    nav_univers: "الأقسام",
    nav_services: "الخدمات",
    nav_gallery: "المعرض",
    nav_infos: "معلومات",
    nav_contact: "تواصل",
    book_short: "احجزي",
    hero_tag: "100% للنساء · أكادير",
    hero_title: "لحظة جمالك الخاصة، لكِ وحدكِ.",
    hero_text: "صالون تجميل نسائي 100% في أكادير بشارع أبراهام بن زيدان، مخصص لتصفيف الشعر، الأظافر والعناية بالجمال.",
    hero_visual: "نسائي · أكادير",
    image_real: "صالون Style It Up · أكادير",
    open_now: "مفتوح · يغلق منتصف الليل",
    closed_now: "مغلق · يفتح الساعة 10:00",
    view_tariffs: "عرض الأسعار",
    daily: "كل يوم",
    univers: "أقسام عناية",
    signature: "الباقة المميزة",
    services_count: "خدمة وباقة",
    univers_kicker: "أقسامنا",
    univers_title: "الجمال، كما تحبين.",
    univers_intro: "خدمات متكاملة للاعتناء بكِ من شعرك حتى أظافرك.",
    service_hair: "تصفيف وعناية بالشعر",
    service_hair_text: "سشوار، قص، صباغة وعلاجات الشعر.",
    service_nails: "العناية بالأظافر",
    service_nails_text: "مانيكير، باديكير، طلاء دائم وتصميم أظافر.",
    service_beauty: "التجميل والعناية",
    service_beauty_text: "عناية بالبشرة، إزالة الشعر، رموش وحواجب.",
    service_japanese_manicure: "المانيكير الياباني",
    service_japanese_manicure_text: "عناية لطيفة لأظافر لامعة وصحية بشكل طبيعي.",
    service_makeup: "المكياج",
    service_makeup_text: "مكياج نهاري، سهرة أو عرائس.",
    service_packs: "باقات الجمال",
    service_packs_text: "باقات مميزة تناسب احتياجاتك ومناسباتك.",
    service_discover: "اكتشفي الأسعار",
    menu_kicker: "الخدمات والأسعار",
    menu_title: "كل خدمة بسعر واضح.",
    menu_intro: "اضغطي على أي خدمة لإضافتها مباشرة إلى طلب الحجز.",
    search_label: "ابحثي عن خدمة",
    search_placeholder: "ابحثي عن خدمة…",
    no_results: "لم يتم العثور على خدمات مطابقة للبحث.",
    book_this_service: "حجز",
    selected_service: "تمت الإضافة",
    add_to_booking: "إضافة إلى الحجز",
    continue_booking: "متابعة ←",
    selected_count: "تم اختيار {n} خدمة",
    experience_kicker: "تجربة Style It Up",
    experience_title: "فضاء جمال مخصص للنساء.",
    experience_text: "شعر، أظافر، تجميل ومكياج: كل أساسيات جمالك في مكان واحد بأكادير.",
    experience_stamp: "جمال · أكادير",
    women_only: "نسائي 100%",
    six_univers: "6 أقسام للعناية",
    daily_hours: "يومياً · 10:00–00:00",
    visit_us: "خططي لزيارتك",
    gallery_kicker: "الصالون",
    gallery_title: "اكتشفي فضاءنا.",
    image_note: "صور حقيقية لصالون Style It Up في أكادير.",
    maps_photos: "مشاهدة الصور على خرائط Google",
    reviews_kicker: "آراء العميلات",
    reviews_title: "عميلاتنا يتحدثن عنا.",
    reviews_cta: "مشاهدة التقييمات على Google",
    practical: "معلومات عملية",
    visit: "زيارة الصالون.",
    address: "العنوان",
    copy_address: "نسخ العنوان",
    address_copied: "تم نسخ العنوان!",
    hours: "أوقات العمل",
    hours_value: "يومياً، 10:00–00:00",
    phone: "الهاتف",
    social: "التواصل",
    maps: "الاتجاهات على خرائط Google",
    contact_kicker: "حجز موعد",
    appointment: "احجزي موعدك الآن.",
    appointment_text: "عبر الهاتف أو واتساب — فريقنا يرد بسرعة.",
    book: "طلب موعد",
    footer_tagline: "فضاء جمال نسائي 100% في أكادير.",
    footer_nav: "التصفح",
    footer_visit: "زورينا",
    footer_contact: "تواصل",
    staff_space: "فضاء الفريق",
    modal_kicker: "موعد",
    name: "الاسم الكامل",
    services_label: "الخدمات المختارة",
    choose_service: "اختاري خدمة…",
    add_service: "+ إضافة",
    date: "التاريخ",
    time: "الساعة",
    booked_label: "محجوز",
    past_label: "منتهي",
    slots_checking: "جاري التحقق من المواعيد…",
    slots_available: "جميع الأوقات المعروضة متاحة.",
    slots_taken_count: "{n} موعد محجوز في هذا اليوم.",
    slots_full: "جميع المواعيد محجوزة في هذا التاريخ. يرجى اختيار يوم آخر.",
    slots_past: "انتهت مواعيد اليوم. يرجى اختيار يوم آخر.",
    notes_label: "ملاحظة (اختياري)",
    notes_placeholder: "تفضيل مصففة، مناسبة، سؤال…",
    confirm_booking: "تأكيد الموعد",
    send_whatsapp: "إرسال عبر واتساب",
    send_whatsapp_confirm: "تأكيد عبر واتساب أيضاً",
    mode_online: "تم حفظ الحجز إلكترونياً مع خيار التأكيد عبر واتساب.",
    mode_whatsapp: "سيتم فتح طلبك مباشرة في واتساب.",
    saving: "جاري حفظ الموعد…",
    opening_wa: "جاري فتح واتساب…",
    popup_fallback: "إذا لم يُفتح واتساب تلقائياً:",
    open_wa_link: "افتحي واتساب من هنا",
    err_name: "يرجى إدخال الاسم الكامل.",
    err_phone: "يرجى إدخال رقم هاتف صحيح.",
    err_service: "يرجى اختيار خدمة واحدة على الأقل.",
    err_date: "يرجى اختيار تاريخ اليوم أو تاريخ قادم.",
    err_slot_taken: "تم حجز هذا التوقيت للتو. يرجى اختيار ساعة أخرى.",
    err_slot_past: "هذا التوقيت قد انتهى بالفعل. يرجى اختيار ساعة أو يوم آخر.",
    err_generic: "تعذر الحفظ إلكترونياً. أرسلي طلبك عبر واتساب أدناه.",
    booking_saved_title: "تم تسجيل الطلب!",
    ref_prefix: "المرجع",
    estimate_label: "التقدير",
    from_prefix: "ابتداءً من",
    on_consultation: "حسب الاتفاق",
    close: "إغلاق",
    menu_open_aria: "فتح القائمة",
    menu_close_aria: "إغلاق القائمة",
    wa_aria: "التواصل مع الصالون عبر واتساب",
    prev_image: "الصورة السابقة",
    next_image: "الصورة التالية",
    group_facials: "العناية بالوجه",
    group_waxing: "إزالة الشعر",
    group_lashes: "الرموش",
    group_brows: "الحواجب",
    group_other: "خدمات أخرى"
  }
};

const PACK_DESCRIPTIONS = {
  "Pack Style It Up — Mains & Pieds": {
    fr: "Manucure + pédicure + faux ongles · design simple gratuit",
    en: "Manicure + pedicure + nail extensions · free simple design",
    ar: "مانيكير + باديكير + أظافر اصطناعية · تصميم بسيط مجاني"
  },
  "Pack Style It Up — Beauté": {
    fr: "Manucure + maquillage + soin visage",
    en: "Manicure + makeup + facial",
    ar: "مانيكير + مكياج + عناية بالوجه"
  },
  "Pack Mariée": {
    fr: "Soin visage + ongles pigmentation + coiffure sur demande",
    en: "Facial + pigmentation nails + hairstyling on request",
    ar: "عناية بالوجه + أظافر + تصفيف شعر حسب الطلب"
  }
};

let menus = [
  {
    key: "hair", fr: "Coiffure", en: "Hairstyling", ar: "تصفيف الشعر",
    items: [
      { fr: "Brushing", en: "Blow-Dry Styling", ar: "سشوار", price: 50, from: true },
      { fr: "Coupe + brushing", en: "Cut + Blow-Dry", ar: "قص + سشوار", price: 130 },
      { fr: "Coiffure bouclée", en: "Curly Hair Styling", ar: "تصفيف كيرلي", price: 70, from: true },
      { fr: "Coiffure", en: "Hair Styling", ar: "تصفيف شعر", price: 70, from: true },
      { fr: "Bain capillaire + masque", en: "Hair Bath + Mask", ar: "حمام شعر + ماسك", price: 30 },
      { fr: "Coloration racines", en: "Root Touch-Up", ar: "صباغة الجذور", price: 150 },
      { fr: "Coloration complète", en: "Full Head Colour", ar: "صباغة كاملة", price: 300, from: true },
      { fr: "Balayage / mèches", en: "Balayage & Highlights", ar: "بالياج / خصل", price: 500, from: true },
      { fr: "Soin cheveux", en: "Hair Care Treatment", ar: "علاج للشعر", price: 200, from: true },
      { fr: "Soin protéiné", en: "Protein Treatment", ar: "علاج البروتين", price: 600, from: true },
      { fr: "Chignon / coiffure mariée", en: "Bridal Updo & Styling", ar: "تسريحة عروس / شينيون", price: 150, from: true }
    ]
  },
  {
    key: "nails", fr: "Onglerie", en: "Nails", ar: "الأظافر",
    items: [
      { fr: "Vernis permanent", en: "Semi-Permanent Gel Polish", ar: "طلاء دائم", price: 100 },
      { fr: "Vernis permanent + design", en: "Gel Polish with Design", ar: "طلاء دائم + تصميم", price: 120 },
      { fr: "Manucure normale", en: "Classic Manicure", ar: "مانيكير كلاسيكي", price: 50 },
      { fr: "Pédicure normale", en: "Classic Pedicure", ar: "باديكير كلاسيكي", price: 100 },
      { fr: "Manucure spa", en: "Spa Manicure", ar: "مانيكير سبا", price: 100 },
      { fr: "Pédicure spa", en: "Spa Pedicure", ar: "باديكير سبا", price: 150 },
      { fr: "Faux ongles + permanent", en: "Nail Extensions + Gel Polish", ar: "أظافر اصطناعية + طلاء دائم", price: 180 },
      { fr: "Capsule + BIAB", en: "Nail Tips + BIAB", ar: "أظافر + BIAB", price: 250 },
      { fr: "Gel / construction", en: "Hard Gel Sculpting", ar: "بناء جل للأظافر", price: 300 },
      { fr: "Dépose", en: "Soak-Off Removal", ar: "إزالة الطلاء/الأظافر", price: 40 },
      { fr: "Nail art", en: "Custom Nail Art", ar: "رسم وتزيين الأظافر", price: 50, from: true }
    ]
  },
  {
    key: "beauty", fr: "Esthétique", en: "Beauty", ar: "التجميل والعناية",
    items: [
      { fr: "Soin visage classique", en: "Signature Facial", ar: "عناية كلاسيكية بالوجه", price: 200, group: "facials" },
      { fr: "HydraFacial", en: "HydraFacial Treatment", ar: "هيدرافيشل", price: 300, group: "facials" },
      { fr: "Soin visage mariée", en: "Bridal Glow Facial", ar: "عناية وجه للعروس", price: 400, group: "facials" },
      { fr: "Épilation visage", en: "Facial Waxing", ar: "إزالة شعر الوجه", price: 70, group: "waxing" },
      { fr: "Duvet", en: "Upper Lip", ar: "الشارب", price: 20, group: "waxing" },
      { fr: "Menton", en: "Chin", ar: "الذقن", price: 20, group: "waxing" },
      { fr: "Épilation demi-bras", en: "Half Arm Waxing", ar: "إزالة شعر نصف الذراع", price: 50, group: "waxing" },
      { fr: "Épilation bras", en: "Arm Waxing", ar: "إزالة شعر الذراعين", price: 80, group: "waxing" },
      { fr: "Épilation aisselles", en: "Underarm Waxing", ar: "إزالة شعر الإبطين", price: 30, group: "waxing" },
      { fr: "Épilation demi-jambes", en: "Half Leg Waxing", ar: "إزالة شعر نصف الساق", price: 60, group: "waxing" },
      { fr: "Épilation jambes", en: "Leg Waxing", ar: "إزالة شعر الساقين", price: 100, group: "waxing" },
      { fr: "Épilation maillot", en: "Bikini Line Waxing", ar: "إزالة شعر البكيني", price: 100, group: "waxing" },
      { fr: "Épilation complète corps", en: "Full Body Waxing", ar: "إزالة شعر الجسم بالكامل", price: 350, group: "waxing" },
      { fr: "Les sourcils", en: "Brow Shaping & Grooming", ar: "تنظيف وتحديد الحواجب", price: 20, group: "waxing" },
      { fr: "Extension de cils", en: "Eyelash Extensions", ar: "تركيب الرموش", price: 50, group: "lashes" },
      { fr: "Extension cil à cil", en: "Classic 1-to-1 Lash Extensions", ar: "رموش كلاسيكية (شعرة بشعرة)", price: 100, group: "lashes" },
      { fr: "Cils permanents", en: "Permanent Lashes", ar: "رموش دائمة", price: 300, from: true, group: "lashes" },
      { fr: "Sourcils + coloration", en: "Brows + Tinting", ar: "حواجب + صباغة", price: 50, group: "brows" }
    ]
  },
  {
    key: "japanese", fr: "Manucure japonaise", en: "Japanese Manicure", ar: "المانيكير الياباني",
    items: [
      { fr: "Manucure japonaise", en: "Japanese Manicure", ar: "مانيكير ياباني", price: 200 },
      { fr: "Manucure japonaise + pédicure spa", en: "Japanese Manicure + Spa Pedicure", ar: "مانيكير ياباني + باديكير سبا", price: 300 }
    ]
  },
  {
    key: "makeup", fr: "Maquillage", en: "Makeup", ar: "المكياج",
    items: [
      { fr: "Maquillage jour / invitée", en: "Soft Glam / Guest Makeup", ar: "مكياج ناعم / مدعوة", price: 100 },
      { fr: "Maquillage soirée", en: "Party Glam Makeup", ar: "مكياج سهرة", price: 150 },
      { fr: "Maquillage mariée", en: "Bridal Glam Makeup", ar: "مكياج عروس", price: null }
    ]
  },
  {
    key: "packs", fr: "Packs", en: "Packs", ar: "الباقات",
    items: [
      { fr: "Pack Style It Up — Mains & Pieds", en: "Style It Up Pack — Hands & Feet", ar: "باقة Style It Up — اليدين والقدمين", price: 430 },
      { fr: "Pack Style It Up — Beauté", en: "Style It Up Package — Beauty", ar: "باقة Style It Up — الجمال", price: 350 },
      { fr: "Pack Mariée", en: "Bridal Package", ar: "باقة العروس", price: null }
    ]
  }
];

const GALLERY_IMAGES = [
  { fr: "Espace coiffure", en: "Hair styling area", ar: "فضاء تصفيف الشعر", src: "assets/real-hair-stations.jpg" },
  { fr: "Bar à ongles", en: "Nail polish bar", ar: "ركن الأظافر", src: "assets/real-nails-bar.jpg" },
  { fr: "Espace pédicure", en: "Pedicure lounge", ar: "فضاء الباديكير", src: "assets/real-pedicure.jpg" },
  { fr: "Bac de lavage & soins", en: "Hair wash & care", ar: "ركن غسل وعلاج الشعر", src: "assets/real-wash-station.jpg" },
  { fr: "Salon d'attente", en: "Waiting lounge", ar: "صالة الانتظار", src: "assets/real-lounge.jpg" },
  { fr: "Accueil", en: "Reception", ar: "الاستقبال", src: "assets/real-reception.jpg" },
  { fr: "Carte des tarifs", en: "Official price menu", ar: "قائمة الأسعار الرسمية", src: "assets/real-menu.jpg" }
];

const savedLang = localStorage.getItem("style-lang");
let lang = ["fr", "en", "ar"].includes(savedLang) ? savedLang : "fr";
let activeMenu = 0;
let searchQuery = "";
let selectedServices = [];
let backendReady = false;
let bookedSlots = new Set();
let lightboxIndex = 0;
let toastTimer = null;

function t(key) {
  return (copy[lang] && copy[lang][key]) || copy.fr[key] || key;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPrice(item) {
  if (item.price === null || item.price === undefined) return t("on_consultation");
  return item.from ? `${t("from_prefix")} ${item.price} DH` : `${item.price} DH`;
}

function getAllServices() {
  return menus.flatMap(menu => menu.items.map(item => ({ ...item, menuKey: menu.key, menuLabel: menu[lang] || menu.fr })));
}

function getCasablancaNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return {
    date: `${map.year}-${map.month}-${map.day}`,
    hour: Number(map.hour === "24" ? 0 : map.hour)
  };
}

function updateOpenStatus() {
  const pill = document.getElementById("open-status");
  const text = document.getElementById("open-status-text");
  if (!pill || !text) return;
  const { hour } = getCasablancaNow();
  const isOpen = hour >= 10 && hour <= 23;
  pill.classList.toggle("is-open", isOpen);
  pill.classList.toggle("is-closed", !isOpen);
  text.textContent = isOpen ? t("open_now") : t("closed_now");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.textContent = lang === "fr" ? "EN" : lang === "en" ? "AR" : "FR";
  }

  const closeBooking = document.getElementById("close-booking");
  if (closeBooking) closeBooking.setAttribute("aria-label", t("close"));
  const lightboxClose = document.getElementById("lightbox-close");
  if (lightboxClose) lightboxClose.setAttribute("aria-label", t("close"));
  const prevBtn = document.getElementById("lightbox-prev");
  if (prevBtn) prevBtn.setAttribute("aria-label", t("prev_image"));
  const nextBtn = document.getElementById("lightbox-next");
  if (nextBtn) nextBtn.setAttribute("aria-label", t("next_image"));
  const floatingWa = document.getElementById("floating-wa");
  if (floatingWa) floatingWa.setAttribute("aria-label", t("wa_aria"));

  const navToggle = document.getElementById("nav-toggle");
  if (navToggle) {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-label", isOpen ? t("menu_close_aria") : t("menu_open_aria"));
  }

  localStorage.setItem("style-lang", lang);
  updateOpenStatus();
  renderMenu();
  renderBookingServices();
  renderSelectedServices();
  renderTimeSlots();
  renderGallery();
  renderReviews();
  updateBookingModeUI();
}

function renderMenu() {
  const tabs = document.getElementById("menu-tabs");
  const container = document.getElementById("menu-content");
  if (!tabs || !container) return;

  const query = searchQuery.trim().toLowerCase();

  tabs.innerHTML = menus.map((menu, i) => `
    <button
      id="menu-tab-${i}"
      class="tab"
      role="tab"
      aria-controls="menu-panel"
      aria-selected="${i === activeMenu && !query}"
      tabindex="${i === activeMenu ? 0 : -1}"
      data-menu="${i}"
      type="button"
    >${escapeHtml(menu[lang] || menu.fr)}</button>
  `).join("");

  const tabButtons = [...tabs.querySelectorAll("[data-menu]")];
  tabButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      activeMenu = Number(button.dataset.menu);
      searchQuery = "";
      const searchInput = document.getElementById("menu-search");
      if (searchInput) searchInput.value = "";
      renderMenu();
    });
    button.addEventListener("keydown", event => {
      let next = null;
      if (event.key === "ArrowRight") next = (index + 1) % tabButtons.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabButtons.length) % tabButtons.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabButtons.length - 1;
      if (next !== null) {
        event.preventDefault();
        activeMenu = next;
        searchQuery = "";
        const searchInput = document.getElementById("menu-search");
        if (searchInput) searchInput.value = "";
        renderMenu();
        document.getElementById(`menu-tab-${next}`)?.focus();
      }
    });
  });

  let html = `<div id="menu-panel" class="panel active" role="tabpanel" aria-labelledby="menu-tab-${activeMenu}" tabindex="0">`;

  if (query) {
    const norm = s => (s || "").normalize("NFD")
      .replace(/[\u0300-\u036f\u064B-\u065F]/g, "").toLowerCase();
    const matches = getAllServices().filter(item =>
      [item.fr, item.en, item.ar, item.menuLabel]
        .some(v => norm(v).includes(norm(query)))
    );
    html += matches.length
      ? matches.map(item => renderRow(item, item.menuLabel)).join("")
      : `<div class="empty-search">${escapeHtml(t("no_results"))}</div>`;
  } else {
    const menu = menus[activeMenu];
    if (menu.key === "beauty") {
      const facials = menu.items.filter(item => item.group === "facials");
      const waxing = menu.items.filter(item => item.group === "waxing");
      const lashes = menu.items.filter(item => item.group === "lashes");
      const brows = menu.items.filter(item => item.group === "brows");
      const other = menu.items.filter(item => !["facials", "waxing", "lashes", "brows"].includes(item.group));
      if (facials.length) html += renderGroup(t("group_facials"), facials);
      if (waxing.length) html += renderGroup(t("group_waxing"), waxing);
      if (lashes.length) html += renderGroup(t("group_lashes"), lashes);
      if (brows.length) html += renderGroup(t("group_brows"), brows);
      if (other.length) html += renderGroup(t("group_other"), other);
    } else if (menu.key === "packs") {
      html += menu.items.map(renderPack).join("");
    } else {
      html += menu.items.map(item => renderRow(item)).join("");
    }
  }

  html += "</div>";
  container.innerHTML = html;

  container.querySelectorAll("[data-book-service]").forEach(btn => {
    btn.addEventListener("click", () => {
      toggleServiceSelection(btn.dataset.bookService);
    });
  });
}

function renderRow(item, categoryLabel = "") {
  const name = item[lang] || item.fr;
  const priceText = formatPrice(item);
  const isSelected = selectedServices.includes(item.fr);
  const sub = categoryLabel ? `<small class="row-cat">${escapeHtml(categoryLabel)}</small>` : "";
  return `
    <div class="row ${isSelected ? "is-selected" : ""}">
      <div class="row-name">${escapeHtml(name)}${sub}</div>
      <div class="row-right">
        <span class="price">${escapeHtml(priceText)}</span>
        <button class="row-book-btn ${isSelected ? "is-selected" : ""}" type="button" data-book-service="${escapeHtml(item.fr)}" aria-pressed="${isSelected}" aria-label="${escapeHtml(t("add_to_booking"))}: ${escapeHtml(name)}" title="${escapeHtml(t("add_to_booking"))}">${isSelected ? "✓" : "+"}</button>
      </div>
    </div>
  `;
}

function renderGroup(title, items) {
  return `<div class="group-title">${escapeHtml(title)}</div>${items.map(item => renderRow(item)).join("")}`;
}

function renderPack(item) {
  const name = item[lang] || item.fr;
  const descObj = PACK_DESCRIPTIONS[item.fr];
  const desc = descObj ? (descObj[lang] || descObj.fr) : "";
  const priceText = formatPrice(item);
  const isSelected = selectedServices.includes(item.fr);
  return `
    <div class="pack ${isSelected ? "is-selected" : ""}">
      <div>
        <div class="pack-name">${escapeHtml(name)}</div>
        ${desc ? `<div class="pack-desc">${escapeHtml(desc)}</div>` : ""}
      </div>
      <div class="pack-right">
        <span class="pack-price">${escapeHtml(priceText)}</span>
        <button class="btn ${isSelected ? "primary" : "ghost"} small" type="button" data-book-service="${escapeHtml(item.fr)}" aria-pressed="${isSelected}">${escapeHtml(isSelected ? `✓ ${t("selected_service")}` : t("add_to_booking"))}</button>
      </div>
    </div>
  `;
}

function renderBookingServices() {
  const select = document.getElementById("booking-service");
  if (!select) return;
  const groups = menus.map(menu => `
    <optgroup label="${escapeHtml(menu[lang] || menu.fr)}">
      ${menu.items.map(item => `<option value="${escapeHtml(item.fr)}">${escapeHtml(item[lang] || item.fr)} — ${escapeHtml(formatPrice(item))}</option>`).join("")}
    </optgroup>
  `).join("");
  select.innerHTML = `<option value="">${escapeHtml(t("choose_service"))}</option>${groups}`;
}

function findServiceByFr(frName) {
  return getAllServices().find(item => item.fr === frName) || null;
}

function addServiceToSelection(frName) {
  if (!frName || selectedServices.includes(frName)) return;
  selectedServices.push(frName);
  renderSelectedServices();
  renderMenu();
}

function toggleServiceSelection(frName) {
  if (!frName) return;
  if (selectedServices.includes(frName)) {
    selectedServices = selectedServices.filter(s => s !== frName);
  } else {
    selectedServices.push(frName);
  }
  renderSelectedServices();
  renderMenu();
}

function updateSelectionBar() {
  const bar = document.getElementById("selection-bar");
  const countEl = document.getElementById("selection-bar-count");
  const totalEl = document.getElementById("selection-bar-total");
  if (!bar || !countEl || !totalEl) return;

  if (selectedServices.length === 0) {
    bar.hidden = true;
    return;
  }

  bar.hidden = false;
  countEl.textContent = t("selected_count").replace("{n}", String(selectedServices.length));
  totalEl.textContent = getEstimateText();
}

function renderSelectedServices() {
  const container = document.getElementById("selected-services");
  const totalEl = document.getElementById("booking-total");
  updateSelectionBar();
  if (!container || !totalEl) return;

  container.innerHTML = selectedServices.map(frName => {
    const item = findServiceByFr(frName);
    const label = item ? (item[lang] || item.fr) : frName;
    return `
      <span class="service-chip">
        <span>${escapeHtml(label)}</span>
        <button type="button" data-remove-service="${escapeHtml(frName)}" aria-label="${escapeHtml(t("close"))}: ${escapeHtml(label)}">×</button>
      </span>
    `;
  }).join("");

  container.querySelectorAll("[data-remove-service]").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedServices = selectedServices.filter(s => s !== btn.dataset.removeService);
      renderSelectedServices();
      renderMenu();
    });
  });

  if (selectedServices.length === 0) {
    totalEl.textContent = "";
    return;
  }

  totalEl.textContent = `${t("estimate_label")}: ${getEstimateText()}`;
}

function isSlotUnavailable(slot, selectedDate) {
  if (bookedSlots.has(slot)) return "booked";
  const now = getCasablancaNow();
  if (selectedDate === now.date) {
    const slotHour = Number(slot.split(":")[0]);
    if (slotHour <= now.hour) return "past";
  }
  return null;
}

function renderTimeSlots() {
  const select = document.getElementById("booking-time");
  const dateInput = document.getElementById("booking-date");
  const hint = document.getElementById("slot-hint");
  if (!select) return;

  const selectedDate = dateInput?.value || "";
  const previousValue = select.value;
  select.innerHTML = TIME_SLOTS.map(slot => {
    const reason = isSlotUnavailable(slot, selectedDate);
    const label = reason === "booked"
      ? ` — ${escapeHtml(t("booked_label"))}`
      : reason === "past"
        ? ` — ${escapeHtml(t("past_label"))}`
        : "";
    return `<option value="${slot}" ${reason ? "disabled" : ""}>${slot}${label}</option>`;
  }).join("");

  const firstAvailable = TIME_SLOTS.find(slot => !isSlotUnavailable(slot, selectedDate));
  if (previousValue && !isSlotUnavailable(previousValue, selectedDate)) {
    select.value = previousValue;
  } else if (firstAvailable) {
    select.value = firstAvailable;
  } else {
    select.value = "";
  }

  if (hint) {
    if (!firstAvailable) {
      const allPast = TIME_SLOTS.every(s => isSlotUnavailable(s, selectedDate) === "past");
      hint.textContent = t(allPast ? "slots_past" : "slots_full");
    } else if (!backendReady) {
      hint.textContent = "";
    } else if (bookedSlots.size > 0) {
      hint.textContent = t("slots_taken_count").replace("{n}", String(bookedSlots.size));
    } else {
      hint.textContent = t("slots_available");
    }
  }
}

async function fetchBookedSlots(date) {
  if (!backendReady || !date) {
    bookedSlots = new Set();
    renderTimeSlots();
    return;
  }
  const hint = document.getElementById("slot-hint");
  if (hint) hint.textContent = t("slots_checking");
  try {
    const res = await fetch(`/api/slots?date=${encodeURIComponent(date)}`);
    if (!res.ok) throw new Error("lookup_failed");
    const data = await res.json();
    if (data.configured === false) {
      backendReady = false;
      bookedSlots = new Set();
    } else {
      bookedSlots = new Set(Array.isArray(data.bookedSlots) ? data.bookedSlots : []);
    }
  } catch {
    bookedSlots = new Set();
  }
  renderTimeSlots();
}

function updateBookingModeUI() {
  const submitBtn = document.getElementById("submit-booking");
  const modeNote = document.getElementById("booking-mode-note");
  if (submitBtn) submitBtn.textContent = backendReady ? t("confirm_booking") : t("send_whatsapp");
  if (modeNote) modeNote.textContent = backendReady ? t("mode_online") : t("mode_whatsapp");
}

function openBookingModal() {
  const modal = document.getElementById("booking-modal");
  const body = document.getElementById("booking-form-body");
  const success = document.getElementById("booking-success");
  const status = document.getElementById("form-status");
  const fallback = document.getElementById("form-fallback");
  if (!modal) return;

  if (body) body.hidden = false;
  if (success) success.hidden = true;
  if (status) { status.textContent = ""; status.className = "form-status"; }
  if (fallback) { fallback.hidden = true; fallback.innerHTML = ""; }

  const dateInput = document.getElementById("booking-date");
  if (dateInput) {
    const today = getCasablancaNow().date;
    dateInput.min = today;
    if (!dateInput.value || dateInput.value < today) dateInput.value = today;
    fetchBookedSlots(dateInput.value);
  }

  renderSelectedServices();
  updateBookingModeUI();
  modal.showModal();
}

function openBookingWithService(frName) {
  addServiceToSelection(frName);
  openBookingModal();
}

function getEstimateText() {
  if (selectedServices.length === 0) return "";
  let sum = 0;
  let hasQuote = false;
  let hasFrom = false;
  selectedServices.forEach(frName => {
    const item = findServiceByFr(frName);
    if (!item || item.price === null || item.price === undefined) {
      hasQuote = true;
    } else {
      sum += Number(item.price);
      if (item.from) hasFrom = true;
    }
  });
  if (sum === 0 && hasQuote) return t("on_consultation");
  const prefix = hasFrom || hasQuote ? `${t("from_prefix")} ` : "";
  return `${prefix}${sum} DH${hasQuote ? " +" : ""}`;
}

function buildWhatsAppUrl({ name, phone, services, date, time, notes, reference, estimate }) {
  const serviceNames = services.map(fr => {
    const item = findServiceByFr(fr);
    return item ? (item[lang] || item.fr) : fr;
  });
  const lines = lang === "fr"
    ? [
        "Bonjour STYLE IT UP,",
        "Je souhaite prendre rendez-vous.",
        reference ? `Référence : ${reference}` : null,
        `Nom : ${name}`,
        `Téléphone : ${phone}`,
        `Prestations : ${serviceNames.join(", ")}`,
        estimate ? `Estimation : ${estimate}` : null,
        `Date : ${date}`,
        `Heure : ${time}`,
        notes ? `Note : ${notes}` : null
      ]
    : lang === "ar"
      ? [
          "مرحباً STYLE IT UP،",
          "أرغب في حجز موعد.",
          reference ? `المرجع: ${reference}` : null,
          `الاسم: ${name}`,
          `الهاتف: ${phone}`,
          `الخدمات: ${serviceNames.join("، ")}`,
          estimate ? `التقدير: ${estimate}` : null,
          `التاريخ: ${date}`,
          `الساعة: ${time}`,
          notes ? `ملاحظة: ${notes}` : null
        ]
      : [
          "Hello STYLE IT UP,",
          "I would like to book an appointment.",
          reference ? `Reference: ${reference}` : null,
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Services: ${serviceNames.join(", ")}`,
          estimate ? `Estimate: ${estimate}` : null,
          `Date: ${date}`,
          `Time: ${time}`,
          notes ? `Note: ${notes}` : null
        ];
  return `https://wa.me/${SALON_PHONE}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`;
}

const REVIEWS = [
  {
    name: "Salma B.",
    service_fr: "Brushing & soin",
    service_en: "Blow-dry & care",
    service_ar: "سشوار وعناية",
    text_fr: "Un accueil chaleureux et un salon magnifique, très propre et calme. Mon brushing était impeccable et a tenu toute la semaine.",
    text_en: "Warm welcome and a gorgeous, spotless, calm salon. My blow-dry looked flawless and lasted all week.",
    text_ar: "استقبال دافئ وصالون رائع ونظيف وهادئ جداً. السشوار كان متقناً وثابتاً طوال الأسبوع."
  },
  {
    name: "Imane K.",
    service_fr: "Vernis permanent",
    service_en: "Gel polish",
    service_ar: "طلاء دائم",
    text_fr: "Travail très soigné sur mes ongles et grand choix de couleurs. L'ambiance est vraiment 100% féminine et relaxante.",
    text_en: "Very neat nail work with a great selection of colours. The atmosphere is truly women-only and relaxing.",
    text_ar: "عمل متقن جداً على أظافري وتشكيلة كبيرة من الألوان. الأجواء نسائية ومريحة تماماً."
  },
  {
    name: "Khadija M.",
    service_fr: "HydraFacial",
    service_en: "HydraFacial",
    service_ar: "هيدرافيشل",
    text_fr: "Je suis sortie avec une peau lumineuse et fraîche. Équipe douce, ponctuelle et à l'écoute. Je recommande sans hésiter.",
    text_en: "I left with glowing, fresh skin. Gentle, punctual and attentive team. Highly recommended.",
    text_ar: "خرجت ببشرة نضرة ومشرقة. فريق لطيف ودقيق في المواعيد ومستمع جيد. أنصح به دون تردد."
  }
];

function renderReviews() {
  const grid = document.getElementById("reviews-grid");
  if (!grid) return;
  grid.innerHTML = REVIEWS.map(review => `
    <article class="review-card">
      <div class="review-stars" aria-label="5/5">★★★★★</div>
      <p class="review-text">« ${escapeHtml(lang === "fr" ? review.text_fr : lang === "ar" ? review.text_ar : review.text_en)} »</p>
      <div class="review-author">
        <strong>${escapeHtml(review.name)}</strong>
        <span>${escapeHtml(lang === "fr" ? review.service_fr : lang === "ar" ? review.service_ar : review.service_en)}</span>
      </div>
    </article>
  `).join("");
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;
  grid.innerHTML = GALLERY_IMAGES.map((item, idx) => `
    <button class="gallery-item" type="button" data-gallery-index="${idx}" aria-label="${escapeHtml(item[lang] || item.fr)}">
      <figure style="margin:0">
        <img src="${item.src}" alt="${escapeHtml(item[lang] || item.fr)} — Style It Up Agadir" loading="lazy">
        <figcaption>${escapeHtml(item[lang] || item.fr)}</figcaption>
      </figure>
    </button>
  `).join("");

  grid.querySelectorAll("[data-gallery-index]").forEach(btn => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.galleryIndex)));
  });
}

function openLightbox(index) {
  lightboxIndex = (index + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-caption");
  const item = GALLERY_IMAGES[lightboxIndex];
  if (!modal || !img || !cap || !item) return;
  img.src = item.src;
  img.alt = `${item[lang] || item.fr} — Style It Up Agadir`;
  cap.textContent = item[lang] || item.fr;
  if (!modal.open) modal.showModal();
}

async function hydrateFromBackend() {
  if (WHATSAPP_ONLY_BOOKING) {
    backendReady = false;
    updateBookingModeUI();
    return;
  }
  try {
    const configRes = await fetch("/api/config", { cache: "no-store" });
    if (configRes.ok) {
      const cfg = await configRes.json();
      backendReady = Boolean(cfg.backendReady);
    }
  } catch {
    backendReady = false;
  }

  try {
    const servicesRes = await fetch("/api/services");
    if (servicesRes.ok) {
      const data = await servicesRes.json();
      if (data.configured && Array.isArray(data.services) && data.services.length > 0) {
        const dbByFr = new Map(data.services.map(s => [s.name_fr, s]));
        menus = menus.map(menu => ({
          ...menu,
          items: menu.items
            .filter(item => {
              const match = dbByFr.get(item.fr);
              return match ? match.available !== false : true;
            })
            .map(item => {
              const match = dbByFr.get(item.fr);
              if (!match) return item;
              return {
                ...item,
                en: match.name_en || item.en,
                ar: match.name_ar || item.ar || item.fr,
                price: match.price === null || match.price === undefined ? null : Number(match.price),
                from: typeof match.price_from === "boolean" ? match.price_from : item.from
              };
            })
        }));

        // Append any brand-new services created in the admin dashboard
        const knownFr = new Set(getAllServices().map(s => s.fr));
        data.services.forEach(s => {
          if (!knownFr.has(s.name_fr) && s.available !== false) {
            const target = menus.find(m => m.key === s.category) || menus[0];
            target.items.push({
              fr: s.name_fr,
              en: s.name_en || s.name_fr,
              ar: s.name_ar || s.name_fr,
              price: s.price === null || s.price === undefined ? null : Number(s.price),
              from: Boolean(s.price_from),
              ...(target.key === "beauty" ? { group: s.group || "other" } : {})
            });
          }
        });

        renderMenu();
        renderBookingServices();
      }
    }
  } catch {
    // Keep curated local menu gracefully
  }

  updateBookingModeUI();
}

// Event wiring
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("primary-navigation");

function closeNavigation() {
  if (!navToggle || !navLinks) return;
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", t("menu_open_aria"));
  navLinks.classList.remove("is-open");
}

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? t("menu_open_aria") : t("menu_close_aria"));
  navLinks?.classList.toggle("is-open", !isOpen);
});

navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNavigation));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeNavigation();
});

document.getElementById("lang-toggle")?.addEventListener("click", () => {
  lang = lang === "fr" ? "en" : lang === "en" ? "ar" : "fr";
  applyLang();
});

["open-booking", "nav-book", "hero-book", "selection-bar-btn"].forEach(id => {
  document.getElementById(id)?.addEventListener("click", openBookingModal);
});

const bookingModal = document.getElementById("booking-modal");
document.getElementById("close-booking")?.addEventListener("click", () => bookingModal?.close());
document.getElementById("booking-done-btn")?.addEventListener("click", () => bookingModal?.close());
bookingModal?.addEventListener("click", event => {
  if (event.target === bookingModal) bookingModal.close();
});

document.getElementById("add-service-btn")?.addEventListener("click", () => {
  const select = document.getElementById("booking-service");
  if (select?.value) {
    addServiceToSelection(select.value);
    select.value = "";
  }
});

document.getElementById("booking-service")?.addEventListener("change", event => {
  if (event.target.value) {
    addServiceToSelection(event.target.value);
    event.target.value = "";
  }
});

document.getElementById("booking-date")?.addEventListener("change", event => {
  fetchBookedSlots(event.target.value);
});

document.getElementById("menu-search")?.addEventListener("input", event => {
  searchQuery = event.target.value || "";
  renderMenu();
});

document.querySelectorAll("[data-menu-target]").forEach(card => {
  card.addEventListener("click", () => {
    activeMenu = Number(card.dataset.menuTarget);
    searchQuery = "";
    const searchInput = document.getElementById("menu-search");
    if (searchInput) searchInput.value = "";
    renderMenu();
  });
});

document.getElementById("copy-address")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(SALON_ADDRESS);
    showToast(t("address_copied"));
  } catch {
    showToast(SALON_ADDRESS);
  }
});

const lightboxModal = document.getElementById("lightbox-modal");
document.getElementById("lightbox-close")?.addEventListener("click", () => lightboxModal?.close());
document.getElementById("lightbox-prev")?.addEventListener("click", () => openLightbox(lightboxIndex - 1));
document.getElementById("lightbox-next")?.addEventListener("click", () => openLightbox(lightboxIndex + 1));
lightboxModal?.addEventListener("click", event => {
  if (event.target === lightboxModal) lightboxModal.close();
});
lightboxModal?.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
  if (event.key === "ArrowRight") openLightbox(lightboxIndex + 1);
});

// Booking submission
document.getElementById("booking-form")?.addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById("form-status");
  const fallback = document.getElementById("form-fallback");
  const submitBtn = document.getElementById("submit-booking");
  const select = document.getElementById("booking-service");

  const setStatus = (msg, type = "") => {
    if (!status) return;
    status.textContent = msg;
    status.className = `form-status${type ? ` is-${type}` : ""}`;
  };

  if (fallback) { fallback.hidden = true; fallback.innerHTML = ""; }

  const name = document.getElementById("booking-name")?.value.trim() || "";
  const phone = document.getElementById("booking-phone")?.value.trim() || "";
  const date = document.getElementById("booking-date")?.value.trim() || "";
  const time = document.getElementById("booking-time")?.value.trim() || "";
  const notes = document.getElementById("booking-notes")?.value.trim() || "";

  if (selectedServices.length === 0 && select?.value) {
    addServiceToSelection(select.value);
    select.value = "";
  }

  if (name.length < 2) { setStatus(t("err_name"), "error"); return; }
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) { setStatus(t("err_phone"), "error"); return; }
  if (selectedServices.length === 0) { setStatus(t("err_service"), "error"); return; }
  if (!date || date < getCasablancaNow().date) { setStatus(t("err_date"), "error"); return; }
  const slotReason = time ? isSlotUnavailable(time, date) : (TIME_SLOTS.every(s => isSlotUnavailable(s, date) === "past") ? "past" : "booked");
  if (!time || slotReason) {
    setStatus(t(slotReason === "past" ? "err_slot_past" : "err_slot_taken"), "error");
    return;
  }

  const estimate = getEstimateText();
  const waUrl = buildWhatsAppUrl({ name, phone, services: selectedServices, date, time, notes, estimate });

  if (backendReady) {
    if (submitBtn) submitBtn.disabled = true;
    setStatus(t("saving"));
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_name: name,
          phone,
          date,
          time_slot: time,
          services: selectedServices,
          notes: notes || null
        })
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 409) {
        bookedSlots.add(time);
        renderTimeSlots();
        setStatus(t("err_slot_taken"), "error");
        if (submitBtn) submitBtn.disabled = false;
        return;
      }

      if (!res.ok || !data.ok) {
        setStatus(t("err_generic"), "error");
        if (fallback) {
          fallback.hidden = false;
          fallback.innerHTML = `${escapeHtml(t("popup_fallback"))} <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("open_wa_link"))}</a>`;
        }
        if (submitBtn) submitBtn.disabled = false;
        return;
      }

      const confirmedWaUrl = buildWhatsAppUrl({
        name, phone, services: selectedServices, date, time, notes, reference: data.reference, estimate
      });
      const body = document.getElementById("booking-form-body");
      const success = document.getElementById("booking-success");
      const summary = document.getElementById("booking-success-summary");
      const refEl = document.getElementById("booking-reference");
      const waLink = document.getElementById("success-wa-link");

      if (body) body.hidden = true;
      if (success) success.hidden = false;
      if (summary) {
        const svcLabels = selectedServices.map(fr => {
          const item = findServiceByFr(fr);
          return item ? (item[lang] || item.fr) : fr;
        }).join(lang === "ar" ? "، " : ", ");
        summary.textContent = `${date} · ${time} — ${svcLabels}`;
      }
      if (refEl) {
        refEl.textContent = data.reference ? `${t("ref_prefix")}: ${data.reference}` : "";
        refEl.hidden = !data.reference;
      }
      if (waLink) waLink.href = confirmedWaUrl;

      bookedSlots.add(time);
      renderTimeSlots();
      selectedServices = [];
      renderSelectedServices();
      renderMenu();
      form.reset();
      if (submitBtn) submitBtn.disabled = false;
      return;
    } catch {
      setStatus(t("err_generic"), "error");
      if (fallback) {
        fallback.hidden = false;
        fallback.innerHTML = `${escapeHtml(t("popup_fallback"))} <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("open_wa_link"))}</a>`;
      }
      if (submitBtn) submitBtn.disabled = false;
      return;
    }
  }

  // Direct WhatsApp booking mode
  setStatus(t("opening_wa"), "success");
  window.open(waUrl, "_blank", "noopener,noreferrer");
  if (fallback) {
    fallback.hidden = false;
    fallback.innerHTML = `${escapeHtml(t("popup_fallback"))} <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("open_wa_link"))}</a>`;
  }
});

// Sticky header shadow + active scroll spy + subtle reveal animation
const header = document.getElementById("site-header");
window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
}, { passive: true });

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("js-reveal");
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
}

// Initialize
applyLang();
hydrateFromBackend();
setInterval(updateOpenStatus, 60000);
