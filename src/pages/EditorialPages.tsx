import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BUSINESS_PLACEHOLDERS, POLICY_CONTENT, WHY_CERTIFIED_MAC } from '../data/content';
import { Link } from '../hooks/useRouter';
import { MEDIA_ASSETS } from '../data/assets';
import { MediaFrame } from '../components/ui/MediaFrame';
import { NotFoundPage } from './NotFoundPage';

export function AboutPage() {
  return (
    <div className="bg-white text-[#1D1D1F] min-h-screen pt-28 pb-24">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-8">
        <div className="max-w-[740px]">
          <p className="text-[12px] tracking-[0.18em] uppercase text-[#6E6E73] mb-2">About Us</p>
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold tracking-[-0.03em] leading-[1.06]">
            Clarity in every Mac decision.
          </h1>
          <p className="mt-5 text-[17px] text-[#424245] leading-relaxed">
            CERTIFIED MAC is built around a simple principle: choosing a computer should feel calm, informed, and transparent. We present hardware clearly, lay out real configuration trade-offs, and keep every purchase detail straightforward.
          </p>
        </div>

        <div className="mt-14 aspect-[16/8] rounded-2xl overflow-hidden bg-[#070709]">
          <MediaFrame
            src={MEDIA_ASSETS.heroMacbookDark}
            alt="Minimalist Mac hardware presentation"
            className="w-full h-full"
            theme="dark"
            fallbackTitle="CERTIFIED MAC"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 border-t border-black/10 pt-12">
          {WHY_CERTIFIED_MAC.map((item) => (
            <div key={item.title}>
              <div className="font-mono text-[12px] text-[#0071E3] mb-2">{item.index}</div>
              <h2 className="font-display text-[19px] font-semibold">{item.title}</h2>
              <p className="mt-2 text-[14px] text-[#6E6E73] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-6 rounded-xl bg-[#F5F5F7] border border-black/[0.06] text-[13px] text-[#6E6E73] leading-relaxed">
          <p className="font-medium text-[#1D1D1F] mb-1">Transparency Note</p>
          <p>{BUSINESS_PLACEHOLDERS.affiliationDisclaimer}</p>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Product Guidance');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill out your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen pt-28 pb-24">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#6E6E73] mb-2">Contact</p>
            <h1 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold tracking-[-0.03em] leading-tight">
              Speak with an advisor.
            </h1>
            <p className="mt-3 text-[15px] text-[#6E6E73] leading-relaxed">
              Ask about Mac configurations, bulk workstation planning, accessory compatibility, or stock timelines.
            </p>
          </div>

          <div className="border-t border-black/10 pt-6 space-y-4 text-[14px]">
            <div>
              <div className="text-[12px] text-[#6E6E73]">Email (Placeholder)</div>
              <div className="font-medium mt-0.5">{BUSINESS_PLACEHOLDERS.email}</div>
            </div>
            <div>
              <div className="text-[12px] text-[#6E6E73]">Phone (Placeholder)</div>
              <div className="font-medium mt-0.5">{BUSINESS_PLACEHOLDERS.phone}</div>
            </div>
            <div>
              <div className="text-[12px] text-[#6E6E73]">Showroom / Office (Placeholder)</div>
              <div className="font-medium mt-0.5">{BUSINESS_PLACEHOLDERS.address}</div>
            </div>
            <div>
              <div className="text-[12px] text-[#6E6E73]">Business Hours (Placeholder)</div>
              <div className="font-medium mt-0.5">{BUSINESS_PLACEHOLDERS.hours}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-black/[0.06] p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="w-10 h-10 text-[#0071E3] mx-auto mb-3" strokeWidth={1.6} />
              <h2 className="font-display text-2xl font-semibold">Inquiry Preview Received</h2>
              <p className="mt-2 text-[14px] text-[#6E6E73] max-w-[420px] mx-auto">
                Thank you, {name}. Connect your email or CRM webhook endpoint in production to receive live customer inquiries.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-6 px-5 py-2.5 bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium rounded-lg cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-display text-xl font-semibold">Send a Message</h2>
              {error && (
                <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-[13px] text-red-700">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-[12px] font-medium mb-1.5">Name *</label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-[14px] rounded-lg border border-black/15 focus:border-[#0071E3] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-[12px] font-medium mb-1.5">Email *</label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-[14px] rounded-lg border border-black/15 focus:border-[#0071E3] outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="c-topic" className="block text-[12px] font-medium mb-1.5">Topic</label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[14px] rounded-lg border border-black/15 bg-white cursor-pointer outline-none"
                >
                  <option>Product Guidance</option>
                  <option>Custom Configuration Quote</option>
                  <option>Studio / Team Order</option>
                  <option>Accessories Compatibility</option>
                  <option>General Support</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-[12px] font-medium mb-1.5">Message *</label>
                <textarea
                  id="c-msg"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your workflow, preferred model, or question..."
                  className="w-full px-3.5 py-2.5 text-[14px] rounded-lg border border-black/15 focus:border-[#0071E3] outline-none resize-y"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium transition-colors cursor-pointer"
              >
                Submit Inquiry (Preview)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function PolicyPage({ policyKey }: { policyKey: string }) {
  const policy = POLICY_CONTENT[policyKey];
  if (!policy) {
    return (
      <NotFoundPage
        title="Policy document not found."
        description="The requested policy page is unavailable. View our Privacy, Terms, Refund, or Shipping policies below or return to the store."
      />
    );
  }
  return (
    <div className="bg-white text-[#1D1D1F] min-h-screen pt-28 pb-24">
      <div className="max-w-[780px] mx-auto px-6 lg:px-8">
        <p className="text-[12px] tracking-[0.16em] uppercase text-[#6E6E73] mb-2">Policy Document</p>
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em]">
          {policy.title}
        </h1>
        <p className="mt-2 text-[13px] text-[#0071E3]">{policy.updated}</p>

        <div className="mt-12 space-y-10 border-t border-black/10 pt-10">
          {policy.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-display text-[20px] font-semibold">{section.heading}</h2>
              <p className="mt-2.5 text-[15px] text-[#424245] leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-black/10 flex flex-wrap gap-4 text-[13px]">
          <Link to="/policies/privacy" className="text-[#0071E3] hover:underline">Privacy</Link>
          <Link to="/policies/terms" className="text-[#0071E3] hover:underline">Terms</Link>
          <Link to="/policies/refund" className="text-[#0071E3] hover:underline">Refund Policy</Link>
          <Link to="/policies/shipping" className="text-[#0071E3] hover:underline">Shipping Policy</Link>
        </div>
      </div>
    </div>
  );
}
