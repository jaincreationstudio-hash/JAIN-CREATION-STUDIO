import React, { useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { SectionId } from './Navbar';

interface ContactSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<'Residential' | 'Commercial'>('Residential');
  const [siteSize, setSiteSize] = useState('');
  const [requirement, setRequirement] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildWhatsAppMessage = () => {
    const lines = [
      `Hello ${STUDIO_INFO.engineerName} (${STUDIO_INFO.firmName}),`,
      'I would like to request an architectural consultation.',
      '',
      `Name: ${name.trim()}`,
      `Phone Number: ${phone.trim()}`,
      `Email ID: ${email.trim()}`,
      `Project Type: ${projectType}`,
      `Site Size / Orientation: ${siteSize.trim() || 'Not specified'}`,
      `Requirements: ${requirement.trim() || 'General architectural & interior consultation'}`,
    ];
    return lines.join('\n');
  };

  const whatsappMessage = buildWhatsAppMessage();
  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsappNumberRaw}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;

    const url = `https://wa.me/${STUDIO_INFO.whatsappNumberRaw}?text=${encodeURIComponent(
      buildWhatsAppMessage()
    )}`;

    // Open WhatsApp safely via programmatic anchor element (no window.open)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSubmitted(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setSiteSize('');
    setRequirement('');
    setSubmitted(false);
    setCopied(false);
  };

  return (
    <section id="contact" className="bg-[#15120F] text-[#F2EEE8] scroll-mt-16">
      {/* Warm sand architectural strip divider */}
      <div className="h-3.5 w-full bg-[#EDE3D8]" aria-hidden="true" />

      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-28 lg:py-32">
        {/* Section Heading */}
        <div className="max-w-[680px] pb-12 sm:pb-16">
          <p className="text-[11.5px] tracking-[0.26em] uppercase text-[#C07A58] font-medium mb-4">
            Contact Us
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.03em] text-balance">
            Begin your project{' '}
            <span className="text-[#F2EEE8]/52">
              with our <span className="text-[#C07A58]">studio.</span>
            </span>
          </h2>
        </div>

        {/* Two-Column Layout: Left = Required Firm Details & Maps Button, Right = WhatsApp Consultation Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* LEFT SIDE: Firm Contact Information */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#1B1713] border border-[#F2EEE8]/12 rounded-[14px] p-7 sm:p-10">
            <div>
              <p className="text-[11.5px] tracking-[0.24em] uppercase text-[#C07A58] font-medium">
                Architecture Practice &amp; Studio Office
              </p>

              {/* Architecture Firm Name */}
              <h3 className="mt-3 text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium tracking-[-0.02em] text-[#F2EEE8]">
                {STUDIO_INFO.firmName}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#F2EEE8]/58">
                {STUDIO_INFO.tagline}
              </p>

              {/* Structured Contact Information List */}
              <dl className="mt-8 border-t border-[#F2EEE8]/14 divide-y divide-[#F2EEE8]/10">
                <div className="py-4 sm:py-5">
                  <dt className="text-[11.5px] tracking-[0.18em] uppercase text-[#F2EEE8]/50">
                    Interior Designer &amp; 3D Visualizer
                  </dt>
                  <dd className="mt-1.5 text-[17px] font-medium text-[#F2EEE8]">
                    {STUDIO_INFO.engineerName}
                  </dd>
                  <dd className="mt-1 text-[13px] text-[#F2EEE8]/60">
                    {STUDIO_INFO.registration}
                  </dd>
                </div>

                <div className="py-4 sm:py-5">
                  <dt className="text-[11.5px] tracking-[0.18em] uppercase text-[#F2EEE8]/50">
                    Contact &amp; WhatsApp Number
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="inline-flex items-center gap-2 text-[17px] font-mono-tech font-medium text-[#F2EEE8] hover:text-[#C07A58] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#C07A58]" />
                      <span>{STUDIO_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={`https://wa.me/${STUDIO_INFO.whatsappNumberRaw}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] text-[#C07A58] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Direct</span>
                    </a>
                  </dd>
                </div>

                <div className="py-4 sm:py-5">
                  <dt className="text-[11.5px] tracking-[0.18em] uppercase text-[#F2EEE8]/50">
                    Complete Office Address
                  </dt>
                  <dd className="mt-1.5 text-[15px] leading-[1.65] text-[#F2EEE8]/85 max-w-[460px]">
                    {STUDIO_INFO.officeAddress}
                  </dd>
                </div>

                <div className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <dt className="text-[11.5px] tracking-[0.18em] uppercase text-[#F2EEE8]/50">
                      Studio Hours &amp; Direct Email
                    </dt>
                    <dd className="mt-1.5 text-[13.5px] text-[#F2EEE8]/70">
                      {STUDIO_INFO.officeHours}
                    </dd>
                  </div>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="text-[13.5px] text-[#C07A58] hover:underline whitespace-nowrap"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>
              </dl>
            </div>

            {/* Office Location Button Linked Directly to Google Maps */}
            <div className="mt-8 pt-6 border-t border-[#F2EEE8]/12 flex flex-wrap items-center justify-between gap-4">
              <a
                href={STUDIO_INFO.officeMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#EDE3D8] text-[#2A211B] hover:bg-[#F2EEE8] px-6 py-3.5 rounded-full text-[13.5px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A58]"
              >
                <MapPin className="w-4 h-4 text-[#C07A58]" />
                <span>Office Location on Google Maps</span>
                <ArrowUpRight className="w-4 h-4 opacity-70" />
              </a>

              <span className="text-[11.5px] font-mono-tech text-[#F2EEE8]/45">
                {STUDIO_INFO.officeCoordinates}
              </span>
            </div>
          </div>

          {/* RIGHT SIDE: Studio Consultation Form -> WhatsApp 9901204811 */}
          <div className="lg:col-span-6 bg-[#1B1713] border border-[#F2EEE8]/12 rounded-[14px] p-7 sm:p-10 flex flex-col justify-between">
            {submitted ? (
              <div className="my-auto py-6 flex flex-col items-start">
                <CheckCircle2 className="w-9 h-9 text-[#C07A58]" strokeWidth={1.6} />
                <h3 className="mt-5 text-[24px] font-medium tracking-[-0.02em] text-[#F2EEE8]">
                  Ready to send on WhatsApp
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#F2EEE8]/70 max-w-[470px]">
                  Your consultation request for{' '}
                  <span className="text-[#F2EEE8] font-medium">{STUDIO_INFO.engineerName}</span>{' '}
                  (<span className="font-mono-tech text-[#EDE3D8]">{STUDIO_INFO.whatsappDisplay}</span>)
                  has been prepared and launched in WhatsApp.
                </p>

                <div className="mt-5 w-full rounded-lg bg-[#15120F] border border-[#F2EEE8]/12 p-4 text-[12.5px] font-mono-tech text-[#F2EEE8]/78 whitespace-pre-wrap leading-relaxed">
                  {whatsappMessage}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#C07A58] text-[#15120F] hover:bg-[#CF8A68] px-5 py-3 rounded-full text-[13px] font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open WhatsApp ({STUDIO_INFO.whatsappDisplay})</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-[#F2EEE8]/18 text-[12.5px] font-medium text-[#F2EEE8]/85 hover:border-[#F2EEE8]/45 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#C07A58]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Brief'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-3 text-[12.5px] text-[#F2EEE8]/60 hover:text-[#F2EEE8] transition-colors cursor-pointer"
                  >
                    Edit / New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col h-full justify-between">
                <div>
                  <p className="text-[11.5px] tracking-[0.24em] uppercase text-[#F2EEE8]/55 font-medium">
                    Direct Engineer Consultation
                  </p>
                  <h3 className="mt-2.5 text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] text-[#F2EEE8]">
                    Request a consultation on WhatsApp
                  </h3>
                  <p className="mt-2 text-[14px] text-[#F2EEE8]/60 leading-relaxed">
                    Fill in your details and requirements below — submitting opens WhatsApp directly
                    to {STUDIO_INFO.engineerName} at{' '}
                    <span className="font-mono-tech text-[#EDE3D8]">{STUDIO_INFO.whatsappDisplay}</span>.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="client-name"
                          className="block text-[11.5px] tracking-[0.14em] uppercase text-[#F2EEE8]/58 mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Rohan Kulkarni"
                          className="w-full rounded-lg bg-[#15120F] border border-[#F2EEE8]/16 px-4 py-2.5 text-[14px] text-[#F2EEE8] placeholder:text-[#F2EEE8]/30 focus:outline-none focus:border-[#C07A58] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="client-phone"
                          className="block text-[11.5px] tracking-[0.14em] uppercase text-[#F2EEE8]/58 mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="client-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98450 12345"
                          className="w-full rounded-lg bg-[#15120F] border border-[#F2EEE8]/16 px-4 py-2.5 text-[14px] text-[#F2EEE8] placeholder:text-[#F2EEE8]/30 focus:outline-none focus:border-[#C07A58] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="client-email"
                          className="block text-[11.5px] tracking-[0.14em] uppercase text-[#F2EEE8]/58 mb-1.5"
                        >
                          Email ID *
                        </label>
                        <input
                          id="client-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="rohan.kulkarni@example.in"
                          className="w-full rounded-lg bg-[#15120F] border border-[#F2EEE8]/16 px-4 py-2.5 text-[14px] text-[#F2EEE8] placeholder:text-[#F2EEE8]/30 focus:outline-none focus:border-[#C07A58] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="site-size"
                          className="block text-[11.5px] tracking-[0.14em] uppercase text-[#F2EEE8]/58 mb-1.5"
                        >
                          Site Size &amp; Facing
                        </label>
                        <input
                          id="site-size"
                          type="text"
                          value={siteSize}
                          onChange={(e) => setSiteSize(e.target.value)}
                          placeholder="e.g. 40 × 60 ft, East-Facing"
                          className="w-full rounded-lg bg-[#15120F] border border-[#F2EEE8]/16 px-4 py-2.5 text-[14px] text-[#F2EEE8] placeholder:text-[#F2EEE8]/30 focus:outline-none focus:border-[#C07A58] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11.5px] tracking-[0.14em] uppercase text-[#F2EEE8]/58 mb-1.5">
                        Project Type
                      </span>
                      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[#15120F] border border-[#F2EEE8]/16">
                        {(['Residential', 'Commercial'] as const).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setProjectType(type)}
                            className={`py-2 rounded-md text-[12.5px] font-medium transition-colors cursor-pointer ${
                              projectType === type
                                ? 'bg-[#C07A58] text-[#15120F]'
                                : 'text-[#F2EEE8]/68 hover:text-[#F2EEE8]'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="project-requirements"
                        className="block text-[11.5px] tracking-[0.14em] uppercase text-[#F2EEE8]/58 mb-1.5"
                      >
                        Project Requirements *
                      </label>
                      <textarea
                        id="project-requirements"
                        rows={3}
                        required
                        value={requirement}
                        onChange={(e) => setRequirement(e.target.value)}
                        placeholder="Describe your plot location, floors needed, Vastu preferences, or interior design requirements..."
                        className="w-full rounded-lg bg-[#15120F] border border-[#F2EEE8]/16 px-4 py-2.5 text-[14px] text-[#F2EEE8] placeholder:text-[#F2EEE8]/30 focus:outline-none focus:border-[#C07A58] transition-colors resize-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#F2EEE8]/12 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#C07A58] text-[#15120F] hover:bg-[#CF8A68] px-6 py-3.5 rounded-full text-[13.5px] font-semibold transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EDE3D8]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Request Consultation</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <span className="text-[12px] font-mono-tech text-[#F2EEE8]/55">
                    WhatsApp · {STUDIO_INFO.whatsappDisplay}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Minimalist Architectural Footer */}
      <footer className="border-t border-[#F2EEE8]/10 py-8">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#F2EEE8]/50">
          <div>
            © {new Date().getFullYear()} {STUDIO_INFO.firmName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            {(['home', 'projects', 'gallery', 'contact'] as SectionId[]).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => onNavigate(sec)}
                className="hover:text-[#F2EEE8] transition-colors capitalize cursor-pointer"
              >
                {sec === 'contact' ? 'Contact Us' : sec}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
};
