import { ArrowRight } from 'lucide-react';
import { Link } from '../hooks/useRouter';

interface NotFoundPageProps {
  title?: string;
  description?: string;
}

export function NotFoundPage({
  title = 'We couldn’t find that page.',
  description = 'The link you followed may be outdated or unavailable in this catalogue. Explore the full lineup from Home or Store.',
}: NotFoundPageProps) {
  return (
    <section className="min-h-[80vh] bg-[#070709] text-white flex flex-col items-center justify-center px-6 pt-28 pb-24 text-center">
      <p className="font-mono text-[12px] tracking-[0.2em] uppercase text-[#2997FF] mb-4">
        Error 404
      </p>
      <h1 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-metallic max-w-[680px]">
        {title}
      </h1>
      <p className="mt-4 text-[16px] text-white/65 max-w-[480px] leading-relaxed">
        {description}
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
        <Link
          to="/"
          className="px-6 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium transition-colors"
        >
          Return to Home
        </Link>
        <Link
          to="/store"
          className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full border border-white/25 hover:border-white/55 hover:bg-white/10 text-white text-[14px] font-medium transition-colors"
        >
          <span>Browse Store</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
