import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage, type LocalizedText } from '../context/LanguageContext';
import { CONTACT_INFO, type InsuranceCategory, type LegalSection } from '../data/shivkavachData';
import { ActionButton } from './ui/ActionButton';
import { HelpGuidanceIcon } from './SectionIcons';
import { SectionContainer } from './ui/SectionContainer';

interface EnquirySectionProps {
  selectedCategory: InsuranceCategory;
  isCategoryHighlighted: boolean;
  onCategoryChange: (category: InsuranceCategory) => void;
  onOpenLegalModal: (sectionId: LegalSection['id']) => void;
}

const CATEGORY_OPTIONS: { value: InsuranceCategory; label: LocalizedText }[] = [
  { value: 'આરોગ્ય વીમો', label: { gu: 'આરોગ્ય વીમો (Health)', en: 'Health Insurance (આરોગ્ય)' } },
  { value: 'વાહન વીમો',   label: { gu: 'વાહન વીમો (Motor)',  en: 'Motor Insurance (વાહન)' } },
  { value: 'જીવન વીમો',   label: { gu: 'જીવન વીમો (Life)',   en: 'Life Insurance (જીવન)' } },
  { value: 'ઘર વીમો',     label: { gu: 'ઘર વીમો (Home)',     en: 'Home Insurance (ઘર)' } },
  { value: 'વ્યવસાય વીમો', label: { gu: 'વ્યવસાય વીમો (Business)', en: 'Business Insurance (વ્યવ.)' } },
  { value: 'સામાન્ય વીમો', label: { gu: 'સામાન્ય વીમો (General)',  en: 'General Insurance (સા.)' } },
];

export function EnquirySection({
  selectedCategory,
  isCategoryHighlighted,
  onCategoryChange,
  onOpenLegalModal,
}: EnquirySectionProps) {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [consent, setConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedDetails, setSubmittedDetails] = useState<{
    name: string;
    category: InsuranceCategory;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedCity = city.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg(t({ gu: 'કૃપા કરીને તમારું પૂરું નામ દાખલ કરો.', en: 'Please enter your full name.' }));
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setErrorMsg(t({ gu: 'કૃપા કરીને માન્ય ૧૦-અંકનો મોબાઇલ નંબર દાખલ કરો.', en: 'Please enter a valid 10-digit mobile number.' }));
      return;
    }
    if (!consent) {
      setErrorMsg(t({ gu: 'આગળ વધવા માટે સંમતિ બોક્સ પર ટિક કરો.', en: 'Please tick the consent box to proceed.' }));
      return;
    }

    setErrorMsg(null);

    const categoryLabel = CATEGORY_OPTIONS.find((opt) => opt.value === selectedCategory)?.label;
    const categoryText = categoryLabel ? t(categoryLabel) : selectedCategory;
    const cityText = trimmedCity ? `\n📍 શહેર / City: ${trimmedCity}` : '';
    const message = t({
      gu: `નમસ્તે શિવકવચ,\n\nમારે ${categoryText} વિશે માહિતી જોઈએ છે.\n\n👤 નામ: ${trimmedName}\n📱 નંબર: ${phone}${cityText}\n\nકૃપા કરીને મને ગુજરાતીમાં માર્ગદર્શન આપો.`,
      en: `Hello Shivkavach,\n\nI would like guidance on ${categoryText}.\n\n👤 Name: ${trimmedName}\n📱 Number: ${phone}${cityText}\n\nPlease guide me in simple Gujarati or English.`,
    });

    const waUrl = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setSubmittedDetails({ name: trimmedName, category: selectedCategory });
    setFullName('');
    setPhone('');
    setCity('');
    setConsent(false);
  };

  const selectedLabel =
    CATEGORY_OPTIONS.find((opt) => opt.value === selectedCategory)?.label ?? CATEGORY_OPTIONS[0].label;

  return (
    <>
      <SectionContainer id="enquiry" className="bg-warm-cream border-t-2 border-deep-purple">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xs:gap-6 sm:gap-8 items-start">

          {/* ── 1. Section heading + intro ── */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 flex flex-col gap-3 xs:gap-3.5">
            <div className="flex items-center gap-3 xs:gap-3.5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={submittedDetails ? 'success' : 'chat'}
                  initial={{ opacity: 0, scale: 0.78, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.78, rotate: 6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 rounded-2xl border-2 border-deep-purple bg-royal-purple shadow-[0_4px_0_#351078] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <HelpGuidanceIcon status={submittedDetails ? 'success' : 'support'} />
                </motion.div>
              </AnimatePresence>
              <h2 className="font-headline sk-section-title md:text-headline-lg text-deep-purple text-balance">
                {t({ gu: 'સલાહ માટે સંપર્ક કરો', en: 'Request Free Guidance' })}
              </h2>
            </div>

            <p className="font-body text-[14px] xs:text-[14.5px] leading-[1.6] sm:text-body-md text-light-on-surface-variant text-pretty">
              {t({
                gu: 'તમારી જરૂરિયાત જણાવો. અમારા પ્રતિનિધિ ફોન અથવા વોટ્સએપ દ્વારા સરળ ગુજરાતીમાં માર્ગદર્શન આપશે.',
                en: 'Share your requirement. Our advisor will reach out via phone or WhatsApp in simple Gujarati or English.',
              })}
            </p>
          </div>

          {/* ── 2. The form card ── */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-cloud-white rounded-2xl border-2 border-deep-purple p-4 xs:p-5 sm:p-6 md:p-8 shadow-[0_6px_0_#351078] flex flex-col gap-4"
            >
              {/* Row 1: Name + Phone — stacked on mobile, 2-col on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 xs:gap-4">

                {/* Full Name */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13.5px] xs:text-[14px] sm:text-label-md text-deep-purple font-semibold">
                    {t({ gu: 'તમારું પૂરું નામ *', en: 'Full Name *' })}
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={fullName}
                    onChange={(e) => { setFullName(e.target.value); if (errorMsg) setErrorMsg(null); }}
                    placeholder={t({ gu: 'દા.ત. રાજેશભાઈ પટેલ', en: 'e.g. Rajeshbhai Patel' })}
                    className="sk-form-input w-full min-h-[52px] px-4 py-3 rounded-xl bg-cloud-white text-light-on-surface placeholder:text-light-on-surface-variant/70 border-2 border-outline-purple focus:border-royal-purple focus:ring-2 focus:ring-primary-soft focus:outline-none font-body text-[16px]"
                  />
                </label>

                {/* Mobile/WhatsApp Number */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13.5px] xs:text-[14px] sm:text-label-md text-deep-purple font-semibold">
                    {t({ gu: 'મોબાઇલ / વોટ્સએપ *', en: 'Mobile / WhatsApp *' })}
                  </span>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined text-xl text-deep-purple absolute left-3.5 pointer-events-none" aria-hidden="true">call</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value); if (errorMsg) setErrorMsg(null); }}
                      placeholder="98765 43210"
                      inputMode="numeric"
                      className="sk-form-input w-full min-h-[52px] pl-11 pr-4 py-3 rounded-xl bg-cloud-white text-light-on-surface placeholder:text-light-on-surface-variant/70 border-2 border-outline-purple focus:border-royal-purple focus:ring-2 focus:ring-primary-soft focus:outline-none font-body text-[16px] tabular-nums"
                    />
                  </div>
                </label>
              </div>

              {/* Row 2: City + Category — stacked on mobile, 2-col on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 xs:gap-4">

                {/* City */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13.5px] xs:text-[14px] sm:text-label-md text-deep-purple font-semibold">
                    {t({ gu: 'શહેર / જિલ્લો', en: 'City / District' })}
                  </span>
                  <input
                    type="text"
                    name="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={t({ gu: 'દા.ત. અમદાવાદ, સુરત', en: 'e.g. Ahmedabad, Surat' })}
                    className="sk-form-input w-full min-h-[52px] px-4 py-3 rounded-xl bg-cloud-white text-light-on-surface placeholder:text-light-on-surface-variant/70 border-2 border-outline-purple focus:border-royal-purple focus:ring-2 focus:ring-primary-soft focus:outline-none font-body text-[16px]"
                  />
                </label>

                {/* Category */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13.5px] xs:text-[14px] sm:text-label-md text-deep-purple font-semibold flex items-center justify-between gap-2">
                    <span>{t({ gu: 'વીમાની કેટેગરી *', en: 'Insurance Category *' })}</span>
                    {isCategoryHighlighted && (
                      <span className="font-label text-xs text-deep-green">
                        {t({ gu: 'પસંદ', en: 'Selected' })}
                      </span>
                    )}
                  </span>
                  <select
                    id="enquiry-category"
                    name="category"
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value as InsuranceCategory)}
                    className={`sk-form-select w-full min-h-[52px] px-4 py-3 rounded-xl bg-cloud-white text-light-on-surface border-2 transition-all font-body text-[16px] ${
                      isCategoryHighlighted
                        ? 'border-royal-purple ring-2 ring-accent-yellow bg-warm-cream'
                        : 'border-outline-purple focus:border-royal-purple focus:ring-2 focus:ring-primary-soft focus:outline-none'
                    }`}
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {t(opt.label)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Consent checkbox */}
              <div className="flex items-start gap-3 pt-1">
                <input
                  id="consent-checkbox"
                  type="checkbox"
                  name="consent"
                  required
                  checked={consent}
                  onChange={(e) => { setConsent(e.target.checked); if (errorMsg) setErrorMsg(null); }}
                  className="mt-0.5 w-6 h-6 rounded border-2 border-outline-purple text-light-primary focus:ring-royal-purple shrink-0 cursor-pointer"
                />
                <p className="font-body text-[13px] xs:text-[13.5px] leading-[1.55] sm:text-body-sm text-light-on-surface-variant">
                  <label htmlFor="consent-checkbox" className="cursor-pointer">
                    {t({
                      gu: 'હું સંપર્ક કરવા અને આ માહિતીનો ઉપયોગ કરવા સંમતિ આપું છું. વધુ માટે',
                      en: 'I consent to being contacted using these details for guidance. See our',
                    })}
                  </label>{' '}
                  <button
                    type="button"
                    onClick={() => onOpenLegalModal('privacy')}
                    className="text-light-primary font-label underline hover:text-deep-purple cursor-pointer py-0.5"
                  >
                    {t({ gu: 'ગોપનીયતા નીતિ', en: 'Privacy Policy' })}
                  </button>
                  {t({ gu: ' વાંચો.', en: '.' })}
                </p>
              </div>

              {/* Error message */}
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl bg-primary-tint border-2 border-light-error p-3.5 text-light-error font-body text-[13.5px] xs:text-[14px] sm:text-body-sm flex items-center gap-2.5"
                >
                  <span className="material-symbols-outlined text-lg shrink-0" aria-hidden="true">error</span>
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Submit button */}
              <div className="pt-1">
                <ActionButton
                  type="submit"
                  variant="primary"
                  className="w-full min-h-[56px] px-6 sm:px-8 py-3 rounded-xl sm:rounded-[8px]"
                >
                  <span className="font-label text-label-lg">
                    {t({ gu: 'વોટ્સએપ પર વિનંતી મોકલો', en: 'Send via WhatsApp' })}
                  </span>
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">send</span>
                </ActionButton>
              </div>

              {/* Success confirmation */}
              {submittedDetails && (
                <div
                  role="status"
                  className="rounded-xl bg-warm-cream border-2 border-deep-green p-4 text-deep-green font-body text-[14px] xs:text-[14.5px] sm:text-body-md flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-2xl shrink-0 mt-0.5" aria-hidden="true">check_circle</span>
                    <span>
                      {t({
                        gu: `આભાર, ${submittedDetails.name}! ${t(selectedLabel)} માટે તમારી વિનંતી નોંધાઈ ગઈ છે.`,
                        en: `Thank you, ${submittedDetails.name}! Your request for ${t(selectedLabel)} has been received.`,
                      })}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedDetails(null)}
                    aria-label={t({ gu: 'સંદેશ બંધ કરો', en: 'Close confirmation' })}
                    className="inline-flex items-center justify-center w-9 h-9 text-deep-green hover:text-deep-purple cursor-pointer shrink-0"
                  >
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">close</span>
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* ── 3. Privacy reassurance + direct CTAs ── */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 flex flex-col gap-3.5 xs:gap-4">

            {/* Privacy card */}
            <div className="bg-cloud-white rounded-2xl border border-outline-purple p-4 xs:p-5 flex flex-col gap-2.5 xs:gap-3">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-2xl text-deep-green shrink-0" aria-hidden="true">shield_lock</span>
                <span className="font-headline text-[17px] xs:text-[18px] sm:text-headline-sm text-deep-purple">
                  {t({ gu: 'તમારી માહિતી સુરક્ષિત છે', en: 'Your Privacy Is Protected' })}
                </span>
              </div>
              <p className="font-body text-[13.5px] xs:text-[14px] leading-[1.6] sm:text-body-sm text-light-on-surface-variant">
                {t({
                  gu: 'આ ફોર્મમાં આધાર, પાન કાર્ડ કે બેંક વિગતો આપવાની જરૂર નથી.',
                  en: 'No Aadhaar, PAN, or bank details required. We only collect basic contact info.',
                })}
              </p>
              <p className="font-body text-[13px] xs:text-[13.5px] leading-[1.55] sm:text-body-sm text-deep-purple">
                {t({
                  gu: 'ક્લેમ વીમા કંપનીની શરતો અને મૂલ્યાંકન પર આધારિત છે.',
                  en: 'Claim approvals depend on the respective insurer\'s terms and underwriting.',
                })}
              </p>
            </div>

            {/* Direct contact CTAs */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 xs:gap-3">
              <ActionButton
                as="a"
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="tertiary"
                className="w-full min-h-[52px] px-4 xs:px-5 py-3 rounded-xl sm:rounded-[8px]"
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">chat</span>
                <span className="font-label text-label-md sm:text-label-lg">
                  {t({ gu: 'વોટ્સએપ કરો', en: 'WhatsApp Us' })}
                </span>
              </ActionButton>
              <ActionButton
                as="a"
                href={`tel:${CONTACT_INFO.phoneTel}`}
                variant="secondary"
                className="w-full min-h-[52px] px-4 xs:px-5 py-3 rounded-xl sm:rounded-[8px]"
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">call</span>
                <span className="font-label text-label-md sm:text-label-lg tabular-nums">
                  {CONTACT_INFO.phone}
                </span>
              </ActionButton>
            </div>
          </div>

        </div>
      </SectionContainer>
    </>
  );
}
