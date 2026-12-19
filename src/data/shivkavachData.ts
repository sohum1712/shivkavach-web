import type { MascotPose } from '../components/MascotSprite';
import type { LocalizedText } from '../context/LanguageContext';

export type InsuranceCategory =
  | 'આરોગ્ય વીમો'
  | 'વાહન વીમો'
  | 'જીવન વીમો'
  | 'ઘર વીમો'
  | 'વ્યવસાય વીમો'
  | 'સામાન્ય વીમો';

export type FinderWho = 'family' | 'vehicle' | 'home' | 'business';
export type FinderGoal = 'medical' | 'future' | 'damage';

export interface ServiceItem {
  id: 'health' | 'motor' | 'life' | 'home' | 'business' | 'general';
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  category: InsuranceCategory;
}

export interface FinderRecommendation {
  title: LocalizedText;
  desc: LocalizedText;
  cat: InsuranceCategory;
  checks: LocalizedText[];
}

export interface ProcessStep {
  numeral: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GuideItem {
  id: string;
  kicker: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  category: InsuranceCategory;
  keyPoints: LocalizedText[];
}

export interface ReelSlide {
  pose: MascotPose;
  headline: LocalizedText;
  body: LocalizedText;
  highlight: LocalizedText;
}

export interface ReelItem {
  id: string;
  graphicId: 'heartbeat' | 'term' | 'cashless' | 'renewal' | 'car' | 'family' | 'glossary';
  duration: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  summary: LocalizedText;
  category: InsuranceCategory;
  tag?: LocalizedText;
  slides: ReelSlide[];
}

export interface TestimonialItem {
  name: LocalizedText;
  locationAndType: LocalizedText;
  quote: LocalizedText;
}

export interface LegalSection {
  id: 'privacy' | 'terms' | 'disclosures';
  title: LocalizedText;
  paragraphs: LocalizedText[];
}

export interface MascotQaItem {
  id: string;
  pose: MascotPose;
  question: LocalizedText;
  answer: LocalizedText;
  category: InsuranceCategory;
}

// ─── Contact Details ─────────────────────────────────────────────────────────
// Update these values when real business contact info is confirmed.
export const CONTACT_INFO = {
  phone:        '+91 81406 98018',
  phoneTel:     '+918140698018',     // tel: href value (no spaces)
  whatsappUrl:  'https://wa.me/918140698018',
  instagramUrl: 'https://www.instagram.com/ad_vaghela_1982?evlk=MXV2djA1a2Y2d2cxcw==',
  linkedinUrl:  'https://www.linkedin.com/in/ashwinvaghela/',
  facebookUrl:  'https://www.facebook.com/share/1cxCh4t9Kx/',
  email:        'advaghela3435@gmail.com',
  emailHref:    'mailto:advaghela3435@gmail.com',
  hoursGu:      'સોમ થી શનિ, સવારે ૧૦:૦૦ થી સાંજે ૭:૦૦',
  hoursEn:      'Mon–Sat, 10:00 AM–7:00 PM',
};
// ─────────────────────────────────────────────────────────────────────────────

export const HOTLINKED_IMAGES = {
  wordmarkLogo:          '/assets/images/wordmark-logo.jpg',
  heroFamilyShield:      '/assets/images/hero-family-shield.jpg',
  planFinderSticker:     '/assets/images/plan-finder-sticker.jpg',
  reelsMegaphoneSticker: '/assets/images/reels-megaphone-sticker.jpg',
  happyCustomersSticker: '/assets/images/happy-customers-sticker.jpg',
};

export const MASCOT_QA_ITEMS: MascotQaItem[] = [
  {
    id: 'cashless',
    pose: 'shield',
    question: {
      gu: 'કેશલેસ ક્લેમ કેવી રીતે થાય?',
      en: 'How does cashless claim work?',
    },
    answer: {
      gu: 'નેટવર્ક હોસ્પિટલમાં તમારું હેલ્થ કાર્ડ અને ID બતાવો. પ્લાન્ડ સારવારમાં ૪૮ કલાક પહેલાં અને ઇમરજન્સીમાં ૨૪ કલાકમાં TPA ડેસ્કને જાણ કરવાથી બિલની પ્રક્રિયા સરળ રહે છે.',
      en: 'Show your health card and ID at a network hospital. Notify the TPA desk 48 hours before planned admission or within 24 hours in emergencies for smooth cashless approval.',
    },
    category: 'આરોગ્ય વીમો',
  },
  {
    id: 'term-cover',
    pose: 'growth',
    question: {
      gu: 'ટર્મ વીમાની રકમ કેટલી રાખવી?',
      en: 'How much term cover should I choose?',
    },
    answer: {
      gu: 'સામાન્ય રીતે તમારી વાર્ષિક આવકના ૧૦ થી ૧૫ ગણું કવર અને ચાલુ લોન તેમજ બાળકોના શિક્ષણની જવાબદારીઓ ઉમેરીને ટર્મ કવર નક્કી કરવું સુરક્ષિત રહે છે.',
      en: 'A practical rule of thumb is 10x to 15x your annual income plus active loans and future family milestones like children’s education.',
    },
    category: 'જીવન વીમો',
  },
  {
    id: 'waiting-period',
    pose: 'thinking',
    question: {
      gu: 'વેઇટિંગ પિરિયડ એટલે શું?',
      en: 'What is a waiting period?',
    },
    answer: {
      gu: 'પોલિસી શરૂ થયા પછી અમુક બીમારીઓ માટે ક્લેમ મળતા પહેલાનો નિશ્ચિત સમયગાળો (જેમ કે ૩૦ દિવસ પ્રારંભિક અથવા ૨–૩ વર્ષ જૂની બીમારી માટે). સમયસર પોલિસી લેવાથી આ અવધિ વહેલી પૂરી થાય છે.',
      en: 'It is the initial period after policy start before specific conditions are covered (e.g., 30 days initial or 2–3 years for pre-existing conditions). Starting early clears this sooner.',
    },
    category: 'આરોગ્ય વીમો',
  },
  {
    id: 'motor-idv',
    pose: 'advising',
    question: {
      gu: 'કાર વીમામાં IDV અને NCB શું છે?',
      en: 'What are IDV & NCB in car insurance?',
    },
    answer: {
      gu: 'IDV એટલે તમારા વાહનની જાહેર કરેલી બજાર કિંમત, અને NCB એટલે ક્લેમ વગરના વર્ષો માટે મળતું રિન્યૂઅલ ડિસ્કાઉન્ટ (૨૦% થી ૫૦%). આ બંનેની સમજણ સાચું પ્રીમિયમ પસંદ કરવામાં મદદ કરે છે.',
      en: 'IDV is your vehicle’s declared market value, and NCB is a 20%–50% renewal discount earned for claim-free years. Balancing both gives fair protection and savings.',
    },
    category: 'વાહન વીમો',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'health',
    title: { gu: 'આરોગ્ય વીમો', en: 'Health Insurance' },
    subtitle: { gu: 'Health Insurance', en: 'Medical & Family Floater' },
    description: {
      gu: 'હોસ્પિટલ ખર્ચ, ફેમિલી ફ્લોટર કવર અને વેઇટિંગ પિરિયડની વિગતો સરળ ભાષામાં સમજો.',
      en: 'Understand hospitalization coverage, family floater plans, cashless networks, and waiting periods clearly.',
    },
    category: 'આરોગ્ય વીમો',
  },
  {
    id: 'motor',
    title: { gu: 'વાહન વીમો', en: 'Motor Insurance' },
    subtitle: { gu: 'Motor Insurance', en: 'Two-Wheeler, Car & Commercial' },
    description: {
      gu: 'ટુ-વ્હીલર, કાર અને કોમર્શિયલ વાહન માટે થર્ડ-પાર્ટી અને ઓન-ડેમેજ કવરની સમજ.',
      en: 'Clear guidance on third-party, own-damage, IDV, and zero-depreciation cover for bikes, cars, and commercial vehicles.',
    },
    category: 'વાહન વીમો',
  },
  {
    id: 'life',
    title: { gu: 'જીવન વીમો', en: 'Life Insurance' },
    subtitle: { gu: 'Life Insurance', en: 'Term Plans & Family Security' },
    description: {
      gu: 'પરિવારની આર્થિક સુરક્ષા માટે ટર્મ પ્લાન અને પોલિસીની મુદત અંગે યોગ્ય માર્ગદર્શન.',
      en: 'Transparent advice on term protection, cover amount calculation, and nominee security for your family.',
    },
    category: 'જીવન વીમો',
  },
  {
    id: 'home',
    title: { gu: 'ઘર વીમો', en: 'Home & Property' },
    subtitle: { gu: 'Home & Property', en: 'Structure & Belongings' },
    description: {
      gu: 'ઘરના બાંધકામ અને ઘરવખરીની સુરક્ષા માટે ઉપલબ્ધ વિવિધ પ્રોપર્ટી કવરની માહિતી.',
      en: 'Explore property protection options covering home structure, household contents, fire, and natural calamities.',
    },
    category: 'ઘર વીમો',
  },
  {
    id: 'business',
    title: { gu: 'વ્યવસાય વીમો', en: 'Business Insurance' },
    subtitle: { gu: 'Business Insurance', en: 'Shop, Office & Stock Cover' },
    description: {
      gu: 'દુકાન, ઓફિસ, આગ-અકસ્માત અને કોમર્શિયલ સુરક્ષા માટે વ્યવસાયિક વીમા માર્ગદર્શન.',
      en: 'Commercial protection guidance for shops, offices, inventory, fire hazards, and staff coverage.',
    },
    category: 'વ્યવસાય વીમો',
  },
  {
    id: 'general',
    title: { gu: 'સામાન્ય વીમો', en: 'General Insurance' },
    subtitle: { gu: 'General Insurance', en: 'Personal Accident & Travel' },
    description: {
      gu: 'પર્સનલ એક્સિડેન્ટ, મુસાફરી વીમો અને અન્ય સામાન્ય સુરક્ષા પોલિસીઓની સમજ.',
      en: 'Easy explanation of personal accident, travel protection, and everyday general coverage policies.',
    },
    category: 'સામાન્ય વીમો',
  },
];

export const FINDER_WHO_OPTIONS: {
  id: FinderWho;
  label: LocalizedText;
  icon: string;
}[] = [
  { id: 'family', label: { gu: 'મારા અને પરિવાર માટે', en: 'For Me & My Family' }, icon: 'family_restroom' },
  { id: 'vehicle', label: { gu: 'મારા વાહન માટે', en: 'For My Vehicle' }, icon: 'directions_car' },
  { id: 'home', label: { gu: 'ઘર અને સંપત્તિ માટે', en: 'For Home & Property' }, icon: 'home' },
  { id: 'business', label: { gu: 'દુકાન કે વ્યવસાય માટે', en: 'For Shop or Business' }, icon: 'storefront' },
];

export const FINDER_GOAL_OPTIONS: {
  id: FinderGoal;
  label: LocalizedText;
  icon: string;
}[] = [
  { id: 'medical', label: { gu: 'હોસ્પિટલ ખર્ચ', en: 'Hospital Bills' }, icon: 'local_hospital' },
  { id: 'future', label: { gu: 'ભવિષ્ય સુરક્ષા', en: 'Future Security' }, icon: 'savings' },
  { id: 'damage', label: { gu: 'નુકસાન કવર', en: 'Damage Cover' }, icon: 'verified_user' },
];

export const FINDER_MAP: Record<`${FinderWho}-${FinderGoal}`, FinderRecommendation> = {
  'family-medical': {
    title: { gu: 'આરોગ્ય વીમો (ફેમિલી ફ્લોટર)', en: 'Health Insurance (Family Floater)' },
    desc: {
      gu: 'પરિવારના તમામ સભ્યો માટે હોસ્પિટલ ખર્ચ, કેશલેસ સારવાર અને ડે-કેર પ્રક્રિયાઓ માટે યોગ્ય માર્ગદર્શન.',
      en: 'Guidance on cashless hospitalization, day-care procedures, and shared family coverage for all members.',
    },
    cat: 'આરોગ્ય વીમો',
    checks: [
      { gu: 'વેઇટિંગ પિરિયડ અને રૂમ રેન્ટ મર્યાદા તપાસો', en: 'Check waiting periods and room-rent limits' },
      { gu: 'નજીકની કેશલેસ હોસ્પિટલ યાદી જુઓ', en: 'Verify nearby cashless network hospitals' },
    ],
  },
  'family-future': {
    title: { gu: 'જીવન વીમો (ટર્મ સુરક્ષા)', en: 'Life Insurance (Term Protection)' },
    desc: {
      gu: 'પરિવારની આર્થિક સુરક્ષા અને લાંબા ગાળાની જવાબદારીઓ માટે સરળ અને પારદર્શક ટર્મ કવર સમજણ.',
      en: 'Pure, transparent term life cover understanding to protect your family’s financial future and milestones.',
    },
    cat: 'જીવન વીમો',
    checks: [
      { gu: 'આવક મુજબ યોગ્ય કવર રકમ નક્કી કરો', en: 'Determine sum assured based on annual income' },
      { gu: 'પોલિસી મુદત અને નોમિની વિગતો તપાસો', en: 'Review policy tenure and nominee details' },
    ],
  },
  'family-damage': {
    title: { gu: 'સામાન્ય વીમો (પર્સનલ એક્સિડેન્ટ)', en: 'General Insurance (Personal Accident)' },
    desc: {
      gu: 'અકસ્માત અને અણધાર્યા જોખમો સામે વ્યક્તિગત અને પરિવારની સુરક્ષા માટે ઉપયોગી વિકલ્પો.',
      en: 'Practical options to safeguard yourself and your family against accidental injuries and unexpected events.',
    },
    cat: 'સામાન્ય વીમો',
    checks: [
      { gu: 'અકસ્માત કવર અને મુસાફરી શરતો વાંચો', en: 'Read accident cover and travel policy terms' },
      { gu: 'ક્લેમ માટે જરૂરી દસ્તાવેજો સમજો', en: 'Understand required claim documentation' },
    ],
  },
  'vehicle-medical': {
    title: { gu: 'વાહન વીમો (ટુ-વ્હીલર / કાર)', en: 'Motor Insurance (Bike / Car)' },
    desc: {
      gu: 'અકસ્માત સમયે વાહન અને મુસાફરોની સુરક્ષા માટે ઓન-ડેમેજ અને પર્સનલ એક્સિડેન્ટ કવર.',
      en: 'Own-damage and personal accident cover guidance to protect both vehicle and passengers on the road.',
    },
    cat: 'વાહન વીમો',
    checks: [
      { gu: 'IDV મૂલ્ય અને NCB ડિસ્કાઉન્ટ તપાસો', en: 'Check IDV value and NCB renewal discount' },
      { gu: 'નજીકના કેશલેસ ગેરેજ નેટવર્કની ખાતરી કરો', en: 'Verify nearby cashless garage network' },
    ],
  },
  'vehicle-future': {
    title: { gu: 'વાહન વીમો (કોમ્પ્રિહેન્સિવ પ્લાન)', en: 'Motor Insurance (Comprehensive Plan)' },
    desc: {
      gu: 'નવા અને જૂના વાહન માટે થર્ડ-પાર્ટી તેમજ ઝીરો-ડેપ્રિસિએશન સુરક્ષાની સંપૂર્ણ સમજ.',
      en: 'Complete overview of third-party liability plus zero-depreciation add-ons for new and existing vehicles.',
    },
    cat: 'વાહન વીમો',
    checks: [
      { gu: 'ઝીરો-ડેપ અને એન્જિન પ્રોટેક્શન એડ-ઓન જુઓ', en: 'Compare zero-dep and engine protection add-ons' },
      { gu: 'સમયસર રિન્યૂઅલથી NCB જાળવી રાખો', en: 'Preserve your No-Claim Bonus with timely renewal' },
    ],
  },
  'vehicle-damage': {
    title: { gu: 'વાહન વીમો (થર્ડ-પાર્ટી અને ઓન-ડેમેજ)', en: 'Motor Insurance (Third-Party & Own Damage)' },
    desc: {
      gu: 'રસ્તા પરના અકસ્માત, ચોરી કે કુદરતી આફતથી થતા નુકસાન સામે વાહન સુરક્ષા.',
      en: 'Coverage against road accidents, theft, and natural calamities for peace of mind while driving.',
    },
    cat: 'વાહન વીમો',
    checks: [
      { gu: 'થર્ડ-પાર્ટી અને ઓન-ડેમેજનો તફાવત સમજો', en: 'Understand third-party vs. own-damage scope' },
      { gu: 'કપાત (Deductible) શરતો ધ્યાનથી વાંચો', en: 'Review voluntary and compulsory deductibles' },
    ],
  },
  'home-medical': {
    title: { gu: 'ઘર વીમો (સંપૂર્ણ ગૃહ સુરક્ષા)', en: 'Home Insurance (Complete Home Shield)' },
    desc: {
      gu: 'ઘર અને પરિવાર બંનેની સુરક્ષા માટે ઘરવખરી અને બાંધકામ કવરની સરળ માહિતી.',
      en: 'Simple guidance on protecting both your residential structure and valuables inside the home.',
    },
    cat: 'ઘર વીમો',
    checks: [
      { gu: 'મકાનની કિંમત અને સામાનની યાદી તૈયાર રાખો', en: 'List building value and key household items' },
      { gu: 'કુદરતી આફત અને આગ કવરની શરતો વાંચો', en: 'Read fire and natural disaster coverage terms' },
    ],
  },
  'home-future': {
    title: { gu: 'ઘર વીમો (બાંધકામ અને સંપત્તિ)', en: 'Home Insurance (Structure & Assets)' },
    desc: {
      gu: 'તમારા સપનાના ઘરને લાંબા ગાળાની આર્થિક સુરક્ષા આપવા માટે યોગ્ય પ્રોપર્ટી પ્લાન.',
      en: 'Long-term financial safeguard for your home investment against unforeseen structural risks.',
    },
    cat: 'ઘર વીમો',
    checks: [
      { gu: 'રીઇન્સ્ટેટમેન્ટ વેલ્યુ વિકલ્પ સમજો', en: 'Understand reinstatement value coverage' },
      { gu: 'લોન સાથે જોડાયેલ પોલિસી શરતો તપાસો', en: 'Verify home-loan linked policy conditions' },
    ],
  },
  'home-damage': {
    title: { gu: 'ઘર વીમો (આગ, ચોરી અને આફત કવર)', en: 'Home Insurance (Fire, Theft & Perils)' },
    desc: {
      gu: 'આગ, પૂર, ભૂકંપ કે ચોરી જેવા નુકસાન સામે ઘર અને ઘરવખરીની સુરક્ષા.',
      en: 'Protection for your residence and household contents from fire, floods, earthquakes, and burglary.',
    },
    cat: 'ઘર વીમો',
    checks: [
      { gu: 'કયા જોખમો આવરી લેવાય છે તેની યાદી જુઓ', en: 'Review the exact list of covered perils' },
      { gu: 'દાવા માટે બિલ અને ફોટા સુરક્ષિત રાખો', en: 'Keep asset invoices and photos safe for claims' },
    ],
  },
  'business-medical': {
    title: { gu: 'વ્યવસાય વીમો (સ્ટાફ અને ગ્રુપ સુરક્ષા)', en: 'Business Insurance (Staff & Group Cover)' },
    desc: {
      gu: 'દુકાન, ઓફિસ કે કારખાનાના કર્મચારીઓ અને માલસામાનની સુરક્ષા માટે વ્યવસાયિક માર્ગદર્શન.',
      en: 'Commercial guidance for protecting employees, shops, offices, and operational inventory.',
    },
    cat: 'વ્યવસાય વીમો',
    checks: [
      { gu: 'કર્મચારીઓની સંખ્યા અને જોખમ કેટેગરી નક્કી કરો', en: 'Assess team size and workplace risk category' },
      { gu: 'ગોડાઉન અને સ્ટોકની મર્યાદા તપાસો', en: 'Check warehouse and stock coverage limits' },
    ],
  },
  'business-future': {
    title: { gu: 'વ્યવસાય વીમો (લાંબા ગાળાની સુરક્ષા)', en: 'Business Insurance (Continuity Shield)' },
    desc: {
      gu: 'તમારા ધંધાની સ્થિરતા અને મોટા આર્થિક નુકસાનથી બચવા માટે યોગ્ય કોમર્શિયલ પોલિસી.',
      en: 'Keep your business resilient against major financial disruptions with tailored commercial policies.',
    },
    cat: 'વ્યવસાય વીમો',
    checks: [
      { gu: 'સ્ટોક, ફર્નિચર અને મશીનરીનું યોગ્ય મૂલ્યાંકન કરો', en: 'Value stock, furniture, and machinery accurately' },
      { gu: 'બિઝનેસ ઇન્ટરપ્શન વિકલ્પ સમજો', en: 'Explore business interruption cover options' },
    ],
  },
  'business-damage': {
    title: { gu: 'વ્યવસાય વીમો (દુકાન અને આગ સુરક્ષા)', en: 'Business Insurance (Shop & Fire Cover)' },
    desc: {
      gu: 'દુકાન, ઓફિસ, સ્ટોક અને કોમર્શિયલ મિલકતને આગ કે અકસ્માતથી થતા નુકસાનનું કવર.',
      en: 'Protect your shop, office premises, and stock against fire, short-circuit, and accidental damage.',
    },
    cat: 'વ્યવસાય વીમો',
    checks: [
      { gu: 'શોર્ટ-સર્કિટ અને કુદરતી આફત કવર તપાસો', en: 'Verify electrical short-circuit and peril cover' },
      { gu: 'દુકાનના સરનામા અને દસ્તાવેજો અપડેટ રાખો', en: 'Keep shop address and license records updated' },
    ],
  },
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    numeral: { gu: '૧', en: '1' },
    title: { gu: 'તમારી જરૂરિયાત જણાવો', en: 'Share Your Need' },
    description: {
      gu: 'પરિવાર, વાહન કે વ્યવસાય માટે શું સુરક્ષા જોઈએ છે તે જણાવો.',
      en: 'Tell us whether you want coverage for family, vehicle, home, or business.',
    },
  },
  {
    numeral: { gu: '૨', en: '2' },
    title: { gu: 'યોગ્ય વિકલ્પો સમજો', en: 'Understand Options' },
    description: {
      gu: 'વિવિધ ઉપલબ્ધ વિકલ્પો અને તેમના મુખ્ય ફીચર્સ સરળ ભાષામાં જાણો.',
      en: 'Learn available policy options and key features in plain, jargon-free language.',
    },
  },
  {
    numeral: { gu: '૩', en: '3' },
    title: { gu: 'પોલિસીની શરતો વાંચો', en: 'Review Policy Terms' },
    description: {
      gu: 'કવરેજ, વેઇટિંગ પિરિયડ અને અપવાદો ધ્યાનથી તપાસો.',
      en: 'Check exact coverage, waiting periods, co-pay clauses, and exclusions.',
    },
  },
  {
    numeral: { gu: '૪', en: '4' },
    title: { gu: 'પસંદગી મુજબ આગળ વધો', en: 'Proceed With Consent' },
    description: {
      gu: 'તમારી સંપૂર્ણ સંમતિ અને સમજણ પછી જ પ્રક્રિયા પૂર્ણ કરો.',
      en: 'Move forward only when you feel 100% confident with no sales pressure.',
    },
  },
  {
    numeral: { gu: '૫', en: '5' },
    title: { gu: 'પોલિસી પછીની સેવા', en: 'Post-Policy Support' },
    description: {
      gu: 'ક્લેમ સમયે દસ્તાવેજો અને વીમા કંપનીની પ્રક્રિયામાં માર્ગદર્શન મેળવો.',
      en: 'Get ongoing assistance with renewals, documentation, and claim procedures.',
    },
  },
];

export const GUIDES: GuideItem[] = [
  {
    id: 'waiting-period',
    kicker: { gu: 'આરોગ્ય વીમો • માર્ગદર્શન', en: 'Health Insurance • Guide' },
    title: {
      gu: 'હેલ્થ ઇન્શ્યોરન્સમાં વેઇટિંગ પિરિયડ શું છે?',
      en: 'What is a waiting period in health insurance?',
    },
    summary: {
      gu: 'પ્રી-એક્ઝિસ્ટિંગ બીમારીઓ અને પ્રારંભિક વેઇટિંગ પિરિયડના નિયમો સરળ ભાષામાં સમજો.',
      en: 'Understand initial waiting periods, specified ailments, and pre-existing disease rules simply.',
    },
    category: 'આરોગ્ય વીમો',
    keyPoints: [
      {
        gu: 'પ્રારંભિક વેઇટિંગ પિરિયડ: સામાન્ય રીતે પોલિસી શરૂ થયાના પ્રથમ ૩૦ દિવસ દરમિયાન (અકસ્માત સિવાય) નવી બીમારીઓ માટે ક્લેમ મળતો નથી.',
        en: 'Initial Waiting Period: Usually the first 30 days from policy start (except accidents) do not cover new illnesses.',
      },
      {
        gu: 'નિર્દિષ્ટ બીમારીઓ (Specified Illnesses): મોતિયો, હર્નિયા, કિડની સ્ટોન વગેરે માટે ૧ થી ૨ વર્ષનો સમયગાળો લાગુ પડી શકે છે.',
        en: 'Specified Illnesses: Conditions like cataract, hernia, or kidney stones often carry a 1–2 year waiting period.',
      },
      {
        gu: 'પ્રી-એક્ઝિસ્ટિંગ ડિસીઝ (PED): પોલિસી લેતા પહેલાની બીમારીઓ માટે નિયમ અનુસાર ૨ થી ૩ વર્ષનો વેઇટિંગ પિરિયડ હોય છે — હંમેશા સાચી તબીબી માહિતી જાહેર કરો.',
        en: 'Pre-Existing Diseases (PED): Existing conditions typically have a 2–3 year wait—always declare medical history honestly.',
      },
    ],
  },
  {
    id: 'car-insurance',
    kicker: { gu: 'વાહન અને મુસાફરી', en: 'Motor & Travel' },
    title: {
      gu: 'કાર વીમો કેવી રીતે પસંદ કરવો?',
      en: 'How to choose the right car insurance?',
    },
    summary: {
      gu: 'IDV, નો-ક્લેમ બોનસ (NCB) અને ઝીરો-ડેપ્રિસિએશન એડ-ઓનની વ્યવહારુ સમજણ.',
      en: 'Practical breakdown of IDV, No-Claim Bonus (NCB), and Zero-Depreciation add-ons.',
    },
    category: 'વાહન વીમો',
    keyPoints: [
      {
        gu: 'IDV (Insured Declared Value): તમારા વાહનની વર્તમાન બજાર કિંમત. વધુ પડતી ઓછી IDV રાખવાથી ક્લેમ સમયે ઓછી રકમ મળી શકે છે.',
        en: 'IDV (Insured Declared Value): Your car’s current market valuation. Setting IDV too low can reduce claim payouts.',
      },
      {
        gu: 'ઝીરો-ડેપ્રિસિએશન (Zero-Dep): પ્લાસ્ટિક, રબર અને મેટલ પાર્ટ્સના ઘસારા વગર પૂર્ણ રિપેરિંગ ખર્ચ મેળવવા માટે ઉપયોગી એડ-ઓન.',
        en: 'Zero-Depreciation: Helpful add-on that covers full repair costs on plastic, rubber, and metal parts without depreciation cuts.',
      },
      {
        gu: 'નો-ક્લેમ બોનસ (NCB): ક્લેમ વગરના દરેક વર્ષે રિન્યૂઅલ પ્રીમિયમ પર ૨૦% થી ૫૦% સુધીની છૂટ — વાહન બદલાય ત્યારે પણ NCB ટ્રાન્સફર થઈ શકે છે.',
        en: 'No-Claim Bonus (NCB): Earn 20% to 50% renewal discounts for claim-free years—transferable even when you change cars.',
      },
    ],
  },
  {
    id: 'claim-guide',
    kicker: { gu: 'ક્લેમ સહાય', en: 'Claim Support' },
    title: {
      gu: 'વીમાનો ક્લેમ કેવી રીતે કરવો?',
      en: 'How to file an insurance claim smoothly?',
    },
    summary: {
      gu: 'વીમા કંપનીને સમયસર જાણ કરવાથી લઈને જરૂરી દસ્તાવેજો તૈયાર રાખવાની સંપૂર્ણ યાદી.',
      en: 'Step-by-step timeline from notifying your insurer on time to organizing essential documents.',
    },
    category: 'સામાન્ય વીમો',
    keyPoints: [
      {
        gu: 'સમયસર જાણ: પ્લાન્ડ હોસ્પિટલાઇઝેશન માટે ૪૮ કલાક પહેલાં અને ઇમરજન્સીમાં ૨૪ કલાકની અંદર વીમા કંપની અથવા TPA ને જાણ કરો.',
        en: 'Timely Intimation: Inform the insurer or TPA 48 hours prior for planned hospitalization and within 24 hours for emergencies.',
      },
      {
        gu: 'જરૂરી દસ્તાવેજો: પોલિસી કોપી, હેલ્થ કાર્ડ/ID, ડોક્ટરની સારવાર નોંધ, ડિસ્ચાર્જ સમરી અને મૂળ બિલો સુરક્ષિત રાખો.',
        en: 'Key Documents: Keep policy copy, health card/ID, doctor’s notes, discharge summary, and original bills organized.',
      },
      {
        gu: 'રિઇમ્બર્સમેન્ટ પ્રક્રિયા: નોન-નેટવર્ક હોસ્પિટલમાં સારવાર લીધી હોય તો ડિસ્ચાર્જ પછી નિયત દિવસોમાં અસલ દસ્તાવેજો જમા કરાવો.',
        en: 'Reimbursement Claims: For non-network hospitals, submit all original bills and reports within the insurer’s stipulated window.',
      },
    ],
  },
];

export const EDUCATIONAL_REELS: ReelItem[] = [
  {
    id: 'edu-1',
    graphicId: 'heartbeat',
    duration: { gu: '૦:૪૫', en: '0:45' },
    title: { gu: 'આજે જ વીમો લેવું કેમ જરૂરી?', en: 'Why buy insurance early?' },
    description: {
      gu: 'ઉંમર અને વેઇટિંગ પિરિયડનો ફાયદો સમયસર પોલિસી લેવાથી કેવી રીતે મળે છે.',
      en: 'How starting early locks lower premiums and completes waiting periods while you are healthy.',
    },
    summary: {
      gu: 'નાની ઉંમરે આરોગ્ય કે ટર્મ વીમો લેવાથી પ્રીમિયમ ઓછું રહે છે અને વેઇટિંગ પિરિયડ જલ્દી પૂરો થાય છે.',
      en: 'Starting health or term cover early keeps premiums affordable and clears waiting periods well before you need them.',
    },
    category: 'આરોગ્ય વીમો',
    slides: [
      {
        pose: 'curious',
        headline: { gu: 'શું હજુ વીમો લેવાની ઉંમર નથી થઈ?', en: 'Thinking you are too young for insurance?' },
        body: {
          gu: 'મોટાભાગના લોકો બીમારી કે જવાબદારી આવ્યા પછી વિચારે છે — પરંતુ ત્યારે પ્રીમિયમ વધુ અને શરતો કડક હોઈ શકે છે.',
          en: 'Many people wait until health issues or major expenses appear—when premiums rise and approvals get stricter.',
        },
        highlight: { gu: 'વહેલી શરૂઆત = ઓછું પ્રીમિયમ', en: 'Early start = Lower premium' },
      },
      {
        pose: 'planning',
        headline: { gu: 'વેઇટિંગ પિરિયડનો ફાયદો', en: 'Clear waiting periods early' },
        body: {
          gu: 'હેલ્થ પ્લાનમાં ૩૦ દિવસથી ૨–૩ વર્ષનો વેઇટિંગ પિરિયડ હોય છે. નાની ઉંમરે પોલિસી લેવાથી તે શાંતિથી પૂરો થઈ જાય છે.',
          en: 'Health policies include 30-day to 2–3 year waiting windows. Starting early clears them while you stay healthy.',
        },
        highlight: { gu: 'સંપૂર્ણ કવરેજ જલ્દી શરૂ', en: 'Full coverage unlocks sooner' },
      },
      {
        pose: 'shield',
        headline: { gu: 'પરિવાર માટે મજબૂત સુરક્ષા કવચ', en: 'Build a strong family shield' },
        body: {
          gu: 'યોગ્ય સમયે લીધેલો વીમો બચતને તબીબી ખર્ચથી બચાવે છે અને ભવિષ્યની શાંતિ આપે છે.',
          en: 'Timely protection keeps your family’s savings safe from sudden medical bills.',
        },
        highlight: { gu: 'બચત અને સુરક્ષા બંને અકબંધ', en: 'Savings & safety stay intact' },
      },
    ],
  },
  {
    id: 'edu-2',
    graphicId: 'term',
    duration: { gu: '૧:૦૫', en: '1:05' },
    title: { gu: 'નિયત પ્રીમિયમ, મોટી સુરક્ષા', en: 'Fixed premium, big protection' },
    description: {
      gu: 'પરિવારની આવક મુજબ ટર્મ કવરની રકમ કેવી રીતે નક્કી કરવી તેની સરળ ગણતરી.',
      en: 'Easy calculation to decide the ideal term cover based on your family’s annual income.',
    },
    summary: {
      gu: 'તમારી વાર્ષિક આવકના ૧૦ થી ૧૫ ગણું કવર અને પરિવારની જવાબદારીઓ ધ્યાનમાં રાખીને ટર્મ પ્લાન પસંદ કરો.',
      en: 'Choose term cover worth 10x to 15x your annual income plus active debts and family responsibilities.',
    },
    category: 'જીવન વીમો',
    slides: [
      {
        pose: 'thinking',
        headline: { gu: 'ટર્મ પ્લાનની રકમ કેટલી હોવી જોઈએ?', en: 'How much term cover is enough?' },
        body: {
          gu: 'ફક્ત ૫–૧૦ લાખની પોલિસી મોંઘવારી અને પરિવારના ખર્ચ સામે પૂરતી નથી હોતી.',
          en: 'A small ₹5–10 lakh policy rarely covers years of household expenses and inflation.',
        },
        highlight: { gu: 'જવાબદારીઓ મુજબ ગણતરી કરો', en: 'Calculate around real needs' },
      },
      {
        pose: 'growth',
        headline: { gu: '૧૦ થી ૧૫ ગણી આવકનો નિયમ', en: 'The 10x–15x income rule' },
        body: {
          gu: 'તમારી વાર્ષિક આવક × ૧૦ થી ૧૫ + હોમ લોન કે અન્ય દેવું = પરિવાર માટે આદર્શ સુરક્ષા રકમ.',
          en: 'Annual Income × 10 to 15 + active loans = Ideal financial cushion for your dependents.',
        },
        highlight: { gu: 'ઓછા પ્રીમિયમમાં મોટું કવર', en: 'High cover at modest cost' },
      },
      {
        pose: 'namaste',
        headline: { gu: 'નોમિની વિગતો હંમેશા સ્પષ્ટ રાખો', en: 'Keep nominee details updated' },
        body: {
          gu: 'પોલિસી લેતી વખતે પરિવારને પોલિસી નંબર અને નોમિની માહિતીની જાણ અવશ્ય કરો.',
          en: 'Always share policy records and nominee information clearly with your family.',
        },
        highlight: { gu: 'પારદર્શક અને સુરક્ષિત ભવિષ્ય', en: 'Clear, secure family future' },
      },
    ],
  },
  {
    id: 'edu-3',
    graphicId: 'cashless',
    duration: { gu: '૦:૫૫', en: '0:55' },
    title: { gu: 'કેશલેસ ક્લેમની સાચી રીત', en: 'The right way to claim cashless' },
    description: {
      gu: 'હોસ્પિટલમાં દાખલ થતી વખતે હેલ્થ કાર્ડ અને પ્રી-ઓથોરાઇઝેશન ફોર્મની સમજ.',
      en: 'How to use your health card and pre-authorization desk smoothly during hospital admission.',
    },
    summary: {
      gu: 'પ્લાન્ડ હોસ્પિટલાઇઝેશનમાં ૪૮ કલાક પહેલાં અને ઇમરજન્સીમાં ૨૪ કલાકમાં વીમા કંપનીના TPA ડેસ્કને જાણ કરો.',
      en: 'Inform the TPA desk 48 hours before planned admission or within 24 hours during emergencies.',
    },
    category: 'આરોગ્ય વીમો',
    slides: [
      {
        pose: 'digital',
        headline: { gu: 'હોસ્પિટલના TPA ડેસ્ક પર જાઓ', en: 'Visit the hospital TPA desk' },
        body: {
          gu: 'દાખલ થતી વખતે પોલિસીદારે પોતાનું હેલ્થ કાર્ડ અને ફોટો ID કાર્ડ ઇન્શ્યોરન્સ ડેસ્ક પર આપવું જરૂરી છે.',
          en: 'Present your health card and government ID right at the hospital insurance desk upon admission.',
        },
        highlight: { gu: 'હેલ્થ કાર્ડ + ID તૈયાર રાખો', en: 'Keep Health Card + ID ready' },
      },
      {
        pose: 'planning',
        headline: { gu: 'સમયમર્યાદાનું ધ્યાન રાખો', en: 'Follow intimation timelines' },
        body: {
          gu: 'આયોજિત સારવાર માટે ૪૮ કલાક પહેલાં અને અચાનક ઇમરજન્સીમાં ૨૪ કલાકની અંદર કંપનીને જાણ કરો.',
          en: 'Notify 48 hours prior for planned procedures and within 24 hours for emergencies.',
        },
        highlight: { gu: '૪૮ કલાક પ્લાન્ડ / ૨૪ કલાક ઇમરજન્સી', en: '48h Planned / 24h Emergency' },
      },
      {
        pose: 'happy',
        headline: { gu: 'ડિસ્ચાર્જ સમયે બિલ તપાસો', en: 'Review final discharge summary' },
        body: {
          gu: 'નોન-મેડિકલ વસ્તુઓ સિવાય મંજૂર થયેલી રકમ સીધી હોસ્પિટલને ચૂકવાય છે — બધી કોપી સાચવી રાખો.',
          en: 'Approved medical expenses settle directly with the hospital—keep copies of all discharge papers.',
        },
        highlight: { gu: 'શાંતિથી સારવાર, ઓછી ચિંતા', en: 'Focus on recovery, less stress' },
      },
    ],
  },
  {
    id: 'edu-4',
    graphicId: 'renewal',
    duration: { gu: '૧:૧૫', en: '1:15' },
    title: { gu: 'આજે યોજના, કાલે લાભ', en: 'Plan today, benefit tomorrow' },
    description: {
      gu: 'લાંબા ગાળાની સુરક્ષા અને યોગ્ય રિન્યૂઅલ શિસ્તથી મળતા બોનસ લાભો.',
      en: 'Long-term coverage rewards and bonus benefits earned through disciplined timely renewals.',
    },
    summary: {
      gu: 'સમયસર પોલિસી રિન્યૂ કરવાથી નો-ક્લેમ બોનસ (NCB) જળવાઈ રહે છે અને કવરેજમાં વધારો થાય છે.',
      en: 'Renewing on time protects your No-Claim Bonus (NCB) and prevents continuity breaks.',
    },
    category: 'વાહન વીમો',
    slides: [
      {
        pose: 'advising',
        headline: { gu: 'રિન્યૂઅલની તારીખ ચૂકશો નહીં', en: 'Never miss your renewal date' },
        body: {
          gu: 'પોલિસી લેપ્સ થવાથી વાહનનું નિરીક્ષણ કરાવવું પડી શકે છે અને હેલ્થ પ્લાનમાં વેઇટિંગ પિરિયડનું નુકસાન થઈ શકે છે.',
          en: 'Lapsed policies may trigger vehicle re-inspection or reset waiting periods in health cover.',
        },
        highlight: { gu: 'સતત ચાલુ પોલિસી = અખંડ લાભ', en: 'Continuous policy = Intact perks' },
      },
      {
        pose: 'growth',
        headline: { gu: 'નો-ક્લેમ બોનસ (NCB) ની તાકાત', en: 'The power of No-Claim Bonus' },
        body: {
          gu: 'ક્લેમ વગરના વર્ષોમાં વાહન વીમામાં ૨૦%–૫૦% ડિસ્કાઉન્ટ અને હેલ્થ વીમામાં ક્યુમ્યુલેટિવ બોનસ વધે છે.',
          en: 'Claim-free years earn 20%–50% motor discounts and cumulative bonus increases in health plans.',
        },
        highlight: { gu: 'સમયસર રિન્યૂઅલથી બચત', en: 'Save more at every renewal' },
      },
      {
        pose: 'trusting',
        headline: { gu: 'શિવકવચ તરફથી રિમાઇન્ડર સહાય', en: 'Timely reminder support' },
        body: {
          gu: 'અમે તમને સમયસર રિન્યૂઅલ અને યોગ્ય અપગ્રેડ વિશે સરળ ગુજરાતીમાં યાદ અપાવીએ છીએ.',
          en: 'We help remind you before due dates and explain worthwhile add-ons clearly.',
        },
        highlight: { gu: 'વિશ્વાસુ સાથ દરેક વર્ષે', en: 'Trusted guidance every year' },
      },
    ],
  },
];

export const AWARENESS_REELS: ReelItem[] = [
  {
    id: 'aware-1',
    graphicId: 'car',
    duration: { gu: '૦:૩૫', en: '0:35' },
    tag: { gu: 'મનોરંજન', en: 'Fun' },
    title: { gu: 'નવી કાર લીધી પણ વીમો ભૂલી ગયા?', en: 'Bought a new car but forgot insurance?' },
    description: {
      gu: 'રમૂજી ગુજરાતી અંદાજમાં વાહન વીમાના મહત્વ પર ખાસ રીલ.',
      en: 'A lighthearted Gujarati story on why motor cover matters from day one.',
    },
    summary: {
      gu: 'નવી કે જૂની કાર રોડ પર ચલાવતા પહેલા થર્ડ-પાર્ટી અને ઓન-ડેમેજ કવર ચકાસવું કાનૂની અને આર્થિક સુરક્ષા માટે જરૂરી છે.',
      en: 'Checking third-party and own-damage protection before driving keeps you legally compliant and financially protected.',
    },
    category: 'વાહન વીમો',
    slides: [
      {
        pose: 'excited',
        headline: { gu: 'નવી કારની ખુશી અને પેંડા!', en: 'New car excitement & celebrations!' },
        body: {
          gu: 'નવી કારના ઉત્સાહમાં ઘણીવાર આપણે પોલિસીમાં ઝીરો-ડેપ અને IDV જેવી વિગતો જોવાનું ભૂલી જઈએ છીએ.',
          en: 'In the excitement of a new vehicle, many buyers skip checking IDV and Zero-Dep add-ons.',
        },
        highlight: { gu: 'ખરીદી સમયે જ શરતો તપાસો', en: 'Check terms at delivery' },
      },
      {
        pose: 'advising',
        headline: { gu: 'ફક્ત થર્ડ-પાર્ટી પૂરતું નથી', en: 'Third-party alone isn’t enough' },
        body: {
          gu: 'થર્ડ-પાર્ટી કવર કાયદા મુજબ ફરજિયાત છે, પરંતુ તમારી પોતાની કારના નુકસાન માટે ઓન-ડેમેજ કવર જરૂરી છે.',
          en: 'Third-party cover is mandatory by law, while own-damage cover protects your own vehicle repairs.',
        },
        highlight: { gu: 'સંપૂર્ણ સુરક્ષા = કોમ્પ્રિહેન્સિવ', en: 'Comprehensive = Complete safety' },
      },
      {
        pose: 'happy',
        headline: { gu: 'નિશ્ચિંત મુસાફરીનો આનંદ માણો', en: 'Enjoy worry-free drives' },
        body: {
          gu: 'સાચી કાર પોલિસી સાથે દરેક લાંબી મુસાફરી બને સુરક્ષિત અને તણાવમુક્ત.',
          en: 'Every road trip feels relaxed when your motor policy is checked and up to date.',
        },
        highlight: { gu: 'સુરક્ષિત ડ્રાઇવ, સુરક્ષિત પરિવાર', en: 'Safe drive, happy family' },
      },
    ],
  },
  {
    id: 'aware-2',
    graphicId: 'family',
    duration: { gu: '૦:૪૦', en: '0:40' },
    tag: { gu: 'જાગૃતિ', en: 'Awareness' },
    title: { gu: 'પરિવારની સુરક્ષા એટલે સાચી શાંતિ', en: 'Family safety is true peace of mind' },
    description: {
      gu: 'તહેવારોની ભેટ સાથે પરિવાર માટે આરોગ્ય સુરક્ષાની વાત.',
      en: 'A thoughtful story about gifting your parents and family reliable health protection.',
    },
    summary: {
      gu: 'પરિવારના વડીલો અને બાળકો માટે યોગ્ય સમ ઇન્શ્યોર્ડ સાથેનો ફેમિલી ફ્લોટર પ્લાન અણધાર્યા ખર્ચ સામે રક્ષણ આપે છે.',
      en: 'An adequate family floater plan protects parents and children from unexpected medical costs.',
    },
    category: 'આરોગ્ય વીમો',
    slides: [
      {
        pose: 'shield',
        headline: { gu: 'વડીલો અને પરિવારની સંભાળ', en: 'Caring for parents & family' },
        body: {
          gu: 'ઘરના દરેક સભ્યની ઉંમર અને જરૂરિયાત અલગ હોય છે — વડીલો માટે ખાસ સીનિયર કેર વિકલ્પો તપાસવા જોઈએ.',
          en: 'Each family member has unique health needs—senior parents often benefit from dedicated plans.',
        },
        highlight: { gu: 'દરેક સભ્ય માટે યોગ્ય કવર', en: 'Right cover for every age' },
      },
      {
        pose: 'planning',
        headline: { gu: 'આરોગ્ય તપાસ અને રૂમ રેન્ટ મર્યાદા', en: 'Check health checkups & room limits' },
        body: {
          gu: 'વાર્ષિક ફ્રી હેલ્થ ચેકઅપ અને નો-રૂમ-રેન્ટ કેપ જેવા ફીચર્સ પોલિસીને વધુ ઉપયોગી બનાવે છે.',
          en: 'Annual preventive checkups and no room-rent caps make hospitalization far smoother.',
        },
        highlight: { gu: 'નાની શરતો, મોટો ફરક', en: 'Small clauses make a big difference' },
      },
      {
        pose: 'namaste',
        headline: { gu: 'તહેવારોમાં સુરક્ષાની સાચી ભેટ', en: 'Gift true security to loved ones' },
        body: {
          gu: 'તમારા પરિવાર માટે યોગ્ય હેલ્થ કવર પસંદ કરવા આજે જ સરળ ગુજરાતીમાં સલાહ લો.',
          en: 'Get clear guidance to pick a dependable health plan for your whole family.',
        },
        highlight: { gu: 'સાચો વીમો, સાચી શાંતિ', en: 'Right cover, real peace' },
      },
    ],
  },
  {
    id: 'aware-3',
    graphicId: 'glossary',
    duration: { gu: '૦:૫૦', en: '0:50' },
    tag: { gu: 'સમજણ', en: 'Explainer' },
    title: { gu: 'પોલિસીના શબ્દો ગુજરાતીમાં સમજો', en: 'Policy jargon made simple' },
    description: {
      gu: 'Deductible, Co-pay અને IDV જેવા અઘરા શબ્દોની સરળ સમજૂતી.',
      en: 'Clear, everyday meanings behind confusing insurance terms like Deductible, Co-pay, and IDV.',
    },
    summary: {
      gu: 'Co-pay એટલે ક્લેમનો એ ભાગ જે પોલિસીધારકે ભોગવવો પડે, અને Deductible એટલે વીમો શરૂ થાય તે પહેલાંની નક્કી કરેલી રકમ.',
      en: 'Co-pay is your shared percentage of a claim, while Deductible is the fixed amount paid before coverage kicks in.',
    },
    category: 'સામાન્ય વીમો',
    slides: [
      {
        pose: 'curious',
        headline: { gu: 'અંગ્રેજી શબ્દોથી ગભરાશો નહીં!', en: 'Don’t let policy terms confuse you!' },
        body: {
          gu: 'પોલિસી દસ્તાવેજમાં આવતા Co-pay, Deductible અને Sub-limit જેવા શબ્દો સમજવા ખૂબ જ સરળ છે.',
          en: 'Terms like Co-pay, Deductible, and Sub-limit sound complex but are simple once explained clearly.',
        },
        highlight: { gu: 'સરળ ગુજરાતીમાં દરેક શબ્દ', en: 'Every term in plain language' },
      },
      {
        pose: 'advising',
        headline: { gu: 'Co-pay અને Deductible નો અર્થ', en: 'Co-pay vs. Deductible' },
        body: {
          gu: 'Co-pay એટલે ક્લેમની અમુક ટકા રકમ તમારે ચૂકવવી પડે; Deductible એટલે નક્કી કરેલી પ્રારંભિક રકમ.',
          en: 'Co-pay is a fixed % you share on each claim; Deductible is a fixed threshold before insurer payout starts.',
        },
        highlight: { gu: '૦% Co-pay વિકલ્પ પસંદગીપાત્ર', en: 'Look for 0% Co-pay when possible' },
      },
      {
        pose: 'trusting',
        headline: { gu: 'પહેલા સમજો, પછી નિર્ણય લો', en: 'Understand first, decide second' },
        body: {
          gu: 'શિવકવચમાં અમે પોલિસીની દરેક મહત્વની લીટી સરળ ભાષામાં સમજાવીએ છીએ.',
          en: 'At Shivkavach, we explain key policy clauses openly before you commit.',
        },
        highlight: { gu: '૧૦૦% પારદર્શક સમજણ', en: '100% transparent clarity' },
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: { gu: 'રમેશભાઈ પટેલ', en: 'Rameshbhai Patel' },
    locationAndType: { gu: 'અમદાવાદ • આરોગ્ય વીમો', en: 'Ahmedabad • Health Insurance' },
    quote: {
      gu: '“આરોગ્ય વીમાની શરતો અંગ્રેજીમાં સમજાતી નહોતી. શિવકવચની ટીમે અમને દરેક મુદ્દો સરળ ગુજરાતીમાં સમજાવ્યો અને ક્લેમ સમયે પણ પૂરો સાથ આપ્યો.”',
      en: '“We couldn’t follow English health policy clauses. The Shivkavach team explained every detail in simple Gujarati and stood by us during our claim.”',
    },
  },
  {
    name: { gu: 'મીનાબેન શાહ', en: 'Meenaben Shah' },
    locationAndType: { gu: 'સુરત • જીવન વીમો', en: 'Surat • Life Insurance' },
    quote: {
      gu: '“પરિવાર માટે ટર્મ પ્લાન લેતી વખતે કોઈ દબાણ વગર અમારી જરૂરિયાત મુજબ યોગ્ય વિકલ્પો બતાવ્યા. ખૂબ જ પારદર્શક અને વિશ્વાસપાત્ર માર્ગદર્શન.”',
      en: '“While choosing a family term plan, they showed options tailored to our needs without any sales pressure. Very transparent and trustworthy guidance.”',
    },
  },
  {
    name: { gu: 'કિશોરભાઈ જાડેજા', en: 'Kishorbhai Jadeja' },
    locationAndType: { gu: 'રાજકોટ • વ્યવસાય વીમો', en: 'Rajkot • Business Insurance' },
    quote: {
      gu: '“દુકાન અને કોમર્શિયલ વાહનના વીમા માટે સમયસર રિન્યૂઅલ રિમાઇન્ડર અને યોગ્ય કવરેજની માહિતી હંમેશા વોટ્સએપ પર જ મળી જાય છે.”',
      en: '“For our shop and commercial vehicles, we always get timely renewal reminders and clear coverage details right on WhatsApp.”',
    },
  },
];

export const LEGAL_SECTIONS: Record<LegalSection['id'], LegalSection> = {
  privacy: {
    id: 'privacy',
    title: { gu: 'ગોપનીયતા નીતિ (Privacy Policy)', en: 'Privacy Policy' },
    paragraphs: [
      {
        gu: 'શિવકવચ (Shivkavach) તમારી અંગત માહિતીની સુરક્ષા માટે પ્રતિબદ્ધ છે. સંપર્ક ફોર્મ દ્વારા લેવામાં આવતી વિગતો (નામ, મોબાઇલ નંબર, શહેર અને વીમાની જરૂરિયાત) નો ઉપયોગ ફક્ત તમને ગુજરાતીમાં વીમા માર્ગદર્શન આપવા માટે જ થાય છે.',
        en: 'Shivkavach is committed to protecting your personal information. Details submitted through our contact form (name, phone number, city, and insurance interest) are used strictly to provide insurance guidance.',
      },
      {
        gu: 'અમે પ્રાથમિક સંપર્ક તબક્કે આધાર કાર્ડ, પાન કાર્ડ કે બેંક ખાતાની વિગતો માંગતા નથી. તમારી સંમતિ વગર તમારી માહિતી કોઈ ત્રાહિત પક્ષને વેચવામાં કે વહેંચવામાં આવતી નથી.',
        en: 'We never ask for Aadhaar, PAN, or bank account details during initial consultation. Your data is never sold or shared with unrelated third parties without your consent.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: { gu: 'નિયમો અને શરતો (Terms & Conditions)', en: 'Terms & Conditions' },
    paragraphs: [
      {
        gu: 'આ વેબસાઇટ પર આપેલી તમામ માહિતી સામાન્ય જાગૃતિ અને શૈક્ષણિક માર્ગદર્શનના હેતુ માટે છે. કોઈપણ વીમા યોજના પસંદ કરતા પહેલા સંબંધિત વીમા કંપનીના સત્તાવાર પોલિસી દસ્તાવેજો અને કસ્ટમર ઇન્ફર્મેશન શીટ (CIS) વાંચવા ફરજિયાત છે.',
        en: 'All content on this website is intended for general awareness and educational guidance. Please review the official insurer policy wording and Customer Information Sheet (CIS) before making any purchase decision.',
      },
      {
        gu: 'વીમાનું પ્રીમિયમ, પાત્રતા, વેઇટિંગ પિરિયડ અને કવરેજ મર્યાદા અરજદારની ઉંમર, આરોગ્ય સ્થિતિ અને વીમા કંપનીના અંડરરાઇટિંગ નિયમો મુજબ બદલાઈ શકે છે.',
        en: 'Premiums, eligibility, waiting periods, and coverage limits depend on applicant age, medical disclosures, and the respective insurer’s underwriting terms.',
      },
    ],
  },
  disclosures: {
    id: 'disclosures',
    title: { gu: 'જરૂરી ખુલાસા (Important Disclosures)', en: 'Important Disclosures' },
    paragraphs: [
      {
        gu: 'શિવકવચ વીમા સંબંધિત માહિતી અને સરળ ગુજરાતીમાં માર્ગદર્શન પૂરું પાડે છે. દાવાની મંજૂરી કે નામંજૂરી સંપૂર્ણપણે સંબંધિત વીમા કંપનીની પોલિસી શરતો, દસ્તાવેજોની ચકાસણી અને નિયમોને આધીન હોય છે.',
        en: 'Shivkavach provides insurance information and guidance. Claim approval or settlement is solely governed by the issuing insurance company’s policy terms, verification, and regulations.',
      },
      {
        gu: 'વેબસાઇટ પર દર્શાવેલ ગ્રાહક પ્રતિભાવો ગ્રાહકોની સ્વૈચ્છિક સંમતિ સાથે પ્રકાશિત કરવામાં આવ્યા છે. આંકડા અને સમીક્ષાઓ ચકાસાયેલ ક્ષેત્ર-અનુભવ પર આધારિત છે.',
        en: 'Customer testimonials on this website are published with voluntary consent. Metrics and reviews are based on verified field experience.',
      },
    ],
  },
};
