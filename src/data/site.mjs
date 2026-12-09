// All facts below are taken from englishouse.ua (Dec 2026). Do not add claims that are not on the original site.

export const SITE = {
  name: 'EnglisHouse',
  url: 'https://englishouse.ua',
  phone: '+38 (067) 539 91 49',
  phoneHref: 'tel:+380675399149',
  phonePl: '+48 888 113 010',
  phonePlHref: 'tel:+48888113010',
  hours: 'з 9:00 до 19:00',
  lessonsHours: 'Заняття з 9:00 до 21:00 за київським часом, 7 днів на тиждень',
  email: 'info@englishouse.com.ua',
  telegramBot: 'https://t.me/englishouse_contact',
  telegramManager: 'https://t.me/Englis_House',
  telegramChannel: 'https://t.me/speakenglish_eh',
  platform: 'https://online.englishouse.com.ua/',
  payUrl: 'https://secure.wayforpay.com/button/b102ca3a7f3be',
  socials: [
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/englishouse_school/' },
    { id: 'telegram', label: 'Telegram-канал', href: 'https://t.me/speakenglish_eh' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/c/englishouse_school' },
    { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@englishouse_school' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/englishouse.ua/' },
  ],
  // Seasonal promo from the original site (December)
  promo: {
    id: 'dec-2026',
    text: '<strong>English під ялинку 🎄</strong> Даруємо +5 занять у грудні',
    cta: 'Отримати подарунок',
  },
  // Lead endpoint. Empty = demo mode (form shows success without sending).
  // On englishouse.ua set e.g. '/order/make_order' or a CRM webhook URL.
  leadEndpoint: '',
};

export const STATS = {
  students: '14 500',
  teachers: '120',
  abroad: '200',
  cambridge: '320',
  schools: '4',
  monthly: '2000',
  platform: '1067',
  since: '2004',
};

export const AGE_GROUPS = [
  { v: 'adult', label: 'Дорослий' },
  { v: 'kid36', label: 'Дитина 3–6' },
  { v: 'kid711', label: 'Дитина 7–11' },
  { v: 'teen', label: 'Підліток 12–17' },
];

export const CHANNELS = [
  { v: 'call', label: 'Дзвінок', icon: 'phone' },
  { v: 'viber', label: 'Viber', icon: 'viber' },
  { v: 'telegram', label: 'Telegram', icon: 'telegram' },
  { v: 'whatsapp', label: 'WhatsApp', icon: 'whatsapp' },
];

// ---------- Prices (USD per lesson, already with 10% discount, packages of 5/10) ----------
const G = (price, extra = {}) => ({ kind: 'group', name: 'Міні-група з викладачем', sub: 'Пакет 5/10 занять', price, people: '2–4 особи', dur: '60 хв', ...extra });
const I = (price, dur = '60 хв', extra = {}) => ({ kind: 'ind', name: 'Індивідуально з викладачем', sub: 'Пакет 5/10 занять', price, people: '1 студент', dur, ...extra });
const N = (price, dur = '60 хв', extra = {}) => ({ kind: 'native', name: 'Native Speaker індивідуально', sub: 'Пакет 5/10 занять', price, people: '1 студент', dur, ...extra });

export const PRICES = {
  adults: { label: 'Дорослим', who: 'adult', url: 'online-for-adults/', plans: [G('13', { pop: true }), I('16'), N('18')] },
  school: { label: 'Школярам', who: 'teen', url: 'online-for-schoolchildren/', plans: [G('13', { pop: true }), I('15/16', '45/60 хв'), N('16', '45 хв')] },
  exams: { label: 'Іспити (НМТ, Cambridge та ін.)', short: 'Іспити', who: 'teen', url: 'price/', plans: [G('15', { pop: true }), I('16')] },
  kids: { label: 'Малюкам 3–6', who: 'kid36', url: 'online-for-children/', plans: [I('13', '35 хв', { name: 'Індивідуально · 35 хвилин' }), I('15', '45 хв', { name: 'Індивідуально · 45 хвилин', pop: true })] },
  speakA: { label: 'Speaking-курс для дорослих', short: 'Speaking дорослим', who: 'adult', url: 'dynamic-speaking-english-course-online-adults/', plans: [I('11', '30 хв', { pop: true }), N('12', '30 хв')] },
  speakK: { label: 'Speaking-курс для дітей', short: 'Speaking дітям', who: 'kid711', url: 'dynamic-speaking-english-course-online-children/', plans: [I('11', '30 хв', { pop: true }), N('12', '30 хв')] },
};

export const DISCOUNTS = [
  { pct: '10%', text: 'на перший пакет або при оплаті від 10 занять' },
  { pct: '15%', text: 'при оплаті 25 занять одним платежем' },
  { pct: '25%', text: 'при оплаті 50 занять одним платежем' },
];

// ---------- Navigation ----------
export const NAV = {
  courses: {
    age: [
      { href: 'online-for-adults/', label: 'Для дорослих', note: 'Загальна, розмовна, бізнес-англійська', icon: 'briefcase' },
      { href: 'online-for-schoolchildren/', label: 'Для школярів', note: 'Від Starters до C1, НМТ, Cambridge', icon: 'backpack' },
      { href: 'online-for-children/', label: 'Для малюків 3–6', note: 'Ігрові заняття 35–45 хв', icon: 'baby' },
    ],
    exams: [
      { href: 'pidgotovka-do-cae-online/', code: 'CAE', label: 'C1 Advanced', c: '#1690cb' },
      { href: 'pidgotovka-do-fce-online/', code: 'FCE', label: 'B2 First', c: '#23955a' },
      { href: 'pidgotovka-do-pet-online/', code: 'PET', label: 'B1 Preliminary', c: '#7956ba' },
      { href: 'pidgotovka-do-ket-online/', code: 'KET', label: 'A2 Key', c: '#e2590f' },
      { href: 'pidgotovka-do-cambridge-yle-pre-a1-starters-a1-movers-a2-flyers-online/', code: 'YLE', label: 'Starters · Movers · Flyers', c: '#d99a00' },
      { href: 'podgotovka-k-zno-po-angliiskomu-onlain/', code: 'НМТ', label: 'Національний мультитест', c: '#e5533a' },
      { href: 'preparation-for-evi-in-english-online/', code: 'ЄВІ', label: 'Для вступу в магістратуру', c: '#1d7a49' },
      { href: 'duolingo-english-test-preparation-online/', code: 'DET', label: 'Duolingo English Test', c: '#5b3d97' },
    ],
    special: [
      { href: 'dynamic-speaking-english-course-online-adults/', label: 'Speaking-курс для дорослих', note: '30 хв, 100% розмовна практика', icon: 'mic' },
      { href: 'dynamic-speaking-english-course-online-children/', label: 'Speaking-курс для дітей', note: 'Для дітей 7–16 років', icon: 'chat' },
      { href: 'it-courses-online/', label: 'IT-курс + English', note: 'Дизайн у Canva для 8–14 років', icon: 'palette' },
    ],
  },
  school: [
    { href: 'about-us/', label: 'Про школу', icon: 'home' },
    { href: 'teachers/', label: 'Викладачі', icon: 'users' },
    { href: 'english-in-dnipro/', label: 'Навчання у Дніпрі', note: '4 школи офлайн', icon: 'pin' },
    { href: 'online-in-poland/', label: 'Навчання у Польщі', icon: 'globe' },
    { href: 'online-in-czech-republic/', label: 'Навчання у Чехії', icon: 'globe' },
    { href: 'online-in-europe/', label: 'Навчання у Європі', icon: 'globe' },
    { href: 'gift/', label: 'Подарунковий сертифікат', icon: 'gift' },
    { href: 'blog/', label: 'Блог', icon: 'book' },
    { href: 'contacts/', label: 'Контакти', icon: 'phone' },
  ],
};

export const SCHOOLS = [
  { tag: 'Правий берег', addr: 'просп. Лесі Українки, 47', email: 'pushkin@englishouse.com.ua' },
  { tag: 'Лівий берег', addr: 'пров. Крушельницької, 4', email: 'left1@englishouse.com.ua' },
  { tag: 'Лівий берег', addr: 'вул. Теплична, 27С', email: 'left2@englishouse.com.ua' },
  { tag: 'Лівий берег', addr: 'вул. Б. Хмельницького, 4', email: 'kalinovaya@englishouse.com.ua' },
];

export const BLOG = [
  { url: '/blog/obuchenie/upper-intermediate-b2-level', img: 'blog-b2', cat: 'Навчання', date: '30.10.2026', title: 'Upper-Intermediate (B2) англійська: що вміє студент і як покращити навички' },
  { url: '/blog/obuchenie/capital-letters-in-english', img: 'blog-caps', cat: 'Навчання', date: '22.10.2026', title: 'Прописні літери в англійській мові: правила, приклади та вправи' },
  { url: '/blog/it-kursy/canva-ai-for-kids-how-to-turn-a-passion-for-gadgets-into-a-useful-skill', img: 'blog-canva', cat: 'IT-курси', date: '13.10.2026', title: 'Canva + AI для дітей: як перетворити захоплення гаджетами на корисну навичку' },
  { url: '/blog/obuchenie/pre-intermediate-a2-level', img: 'blog-a2', cat: 'Навчання', date: '05.10.2026', title: 'Pre-Intermediate (A2) — який це рівень англійської та що потрібно знати' },
  { url: '/blog/obuchenie/english-level-test-how-to-check-your-knowledge-online-and-determine-your-level', img: 'blog-test', cat: 'Навчання', date: '12.06.2026', title: 'Тест на рівень англійської: як перевірити знання онлайн і визначити свій рівень' },
  { url: '/blog/it-kursy/how-to-give-your-child-their-first-digital-skills-tips-for-new-parents', img: 'blog-digital', cat: 'IT-курси', date: '04.06.2026', title: 'Як дати дитині перші цифрові навички: поради для батьків-новачків' },
  { url: '/blog/obuchenie/how-to-help-your-child-learn-english-in-poland-tips-for-ukrainian-parents', img: 'blog-poland', cat: 'Навчання', date: '01.06.2026', title: 'Як допомогти дитині вивчити англійську у Польщі: поради для українських батьків' },
  { url: '/blog/novosti/what-level-of-english-is-required-to-work-in-the-civil-service-of-ukraine', img: 'blog-civil', cat: 'Новини', date: '20.05.2026', title: 'Який рівень англійської потрібен для роботи в держслужбі України у 2026 році' },
  { url: '/blog/it-kursy/child-development-by-age-what-competencies-to-develop-at-each-age', img: 'blog-dev', cat: 'IT-курси', date: '03.05.2026', title: 'Розвиток дітей за віковими періодами: які компетенції формувати в кожному віці' },
];
