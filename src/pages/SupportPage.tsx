import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { BUSINESS_PLACEHOLDERS, SUPPORT_FAQS } from '../data/content';
import { Link } from '../hooks/useRouter';

export function SupportPage() {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(SUPPORT_FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SUPPORT_FAQS;
    return SUPPORT_FAQS.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="bg-white text-[#1D1D1F] min-h-screen pt-28 pb-24">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-8">
        <div className="text-center max-w-[660px] mx-auto">
          <p className="text-[12px] tracking-[0.18em] uppercase text-[#6E6E73] mb-2">
            Certified Mac Support
          </p>
          <h1 className="font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold tracking-[-0.03em] leading-tight">
            How can we help?
          </h1>
          <p className="mt-3 text-[15px] text-[#6E6E73]">
            Find practical configuration advice, ordering clarity, delivery templates, and answers to common questions.
          </p>

          <div className="mt-8 relative max-w-[520px] mx-auto">
            <Search className="w-4 h-4 text-[#6E6E73] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search support topics or FAQs..."
              className="w-full pl-11 pr-4 py-3 text-[14px] rounded-xl bg-[#F5F5F7] border border-black/10 outline-none focus:border-[#0071E3]"
            />
          </div>
        </div>

        {/* Support Topic Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Compare Before You Choose',
              text: 'Inspect chip, unified memory, storage, ports, and weight across up to three Mac models.',
              cta: 'Open Compare Tool',
              href: '/compare',
            },
            {
              title: 'Purchase Assistance',
              text: 'Share your daily applications and budget range to receive a balanced configuration suggestion.',
              cta: 'Contact Advisors',
              href: '/contact',
            },
            {
              title: 'Policies & Shipping',
              text: 'Review editable templates covering shipping windows, returns, privacy, and terms.',
              cta: 'Shipping Policy',
              href: '/policies/shipping',
            },
          ].map((card) => (
            <div key={card.title} className="p-6 rounded-2xl bg-[#F5F5F7] border border-black/[0.06] flex flex-col">
              <h2 className="font-display text-[18px] font-semibold">{card.title}</h2>
              <p className="mt-2 text-[14px] text-[#6E6E73] leading-relaxed flex-1">{card.text}</p>
              <Link to={card.href} className="mt-5 text-[13px] font-medium text-[#0071E3] hover:underline">
                {card.cta} →
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20">
          <h2 className="font-display text-[26px] font-semibold tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          {filteredFaqs.length === 0 ? (
            <div className="py-12 text-center border-y border-black/10 text-[14px] text-[#6E6E73]">
              No matching FAQs found for “{query}”.
            </div>
          ) : (
            <div className="divide-y divide-black/10 border-y border-black/10">
              {filteredFaqs.map((faq) => {
                const open = openId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? null : faq.id)}
                      aria-expanded={open}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div>
                        <span className="block text-[11px] text-[#0071E3] font-medium mb-1">{faq.category}</span>
                        <span className="font-display text-[17px] font-medium">{faq.question}</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && (
                      <p className="pb-5 text-[14px] text-[#6E6E73] leading-relaxed max-w-[780px]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-16 p-6 rounded-2xl bg-[#0B0B0E] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-[18px] font-semibold">Direct Support (Placeholder Contact)</h3>
            <p className="text-[13px] text-white/65 mt-1">
              {BUSINESS_PLACEHOLDERS.email} · {BUSINESS_PLACEHOLDERS.phone}
            </p>
          </div>
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-lg bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium whitespace-nowrap text-center"
          >
            Send Inquiry
          </Link>
        </div>
      </div>
    </div>
  );
}
