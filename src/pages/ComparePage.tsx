import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { formatINR } from '../utils/format';
import { Link } from '../hooks/useRouter';
import { MediaFrame } from '../components/ui/MediaFrame';

export function ComparePage() {
  const macModels = useMemo(() => PRODUCTS.filter((p) => p.category !== 'accessories'), []);
  const [selectedIds, setSelectedIds] = useState<[string, string, string]>([
    macModels[0]?.id || '',
    macModels[2]?.id || '',
    macModels[4]?.id || '',
  ]);
  const [highlightDiffs, setHighlightDiffs] = useState(false);

  const selectedProducts = selectedIds.map((id) => macModels.find((m) => m.id === id) || macModels[0]);

  const updateSlot = (slotIdx: 0 | 1 | 2, newId: string) => {
    setSelectedIds((prev) => {
      const next: [string, string, string] = [...prev];
      next[slotIdx] = newId;
      return next;
    });
  };

  const rows = [
    { label: 'Starting Price (Indicative INR)', values: selectedProducts.map((p) => formatINR(p.basePriceINR)) },
    { label: 'Chip', values: selectedProducts.map((p) => p.specs.chip) },
    { label: 'CPU', values: selectedProducts.map((p) => p.specs.cpu) },
    { label: 'GPU', values: selectedProducts.map((p) => p.specs.gpu) },
    { label: 'Unified Memory', values: selectedProducts.map((p) => p.specs.memory) },
    { label: 'Storage', values: selectedProducts.map((p) => p.specs.storage) },
    { label: 'Display', values: selectedProducts.map((p) => p.specs.display) },
    { label: 'Weight', values: selectedProducts.map((p) => p.specs.weight) },
    { label: 'Battery / Power', values: selectedProducts.map((p) => p.specs.battery) },
    { label: 'Connectivity', values: selectedProducts.map((p) => p.specs.connectivity) },
    { label: 'Availability', values: selectedProducts.map((p) => p.availability) },
  ];

  return (
    <div className="bg-white text-[#1D1D1F] min-h-screen pt-24 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="text-center max-w-[680px] mx-auto mb-12">
          <p className="text-[12px] tracking-[0.18em] uppercase text-[#6E6E73] mb-2">
            Side-by-Side Specs
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.03em] leading-tight">
            Compare Mac Models.
          </h1>
          <p className="mt-3 text-[15px] text-[#6E6E73]">
            Select any three Mac models to inspect chip architecture, display scale, memory, storage, and connectivity side by side.
          </p>

          <label className="mt-6 inline-flex items-center gap-2.5 text-[13px] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={highlightDiffs}
              onChange={(e) => setHighlightDiffs(e.target.checked)}
              className="w-4 h-4 accent-[#0071E3] cursor-pointer"
            />
            <span>Highlight differences only</span>
          </label>
        </div>

        {/* Responsive Comparison Matrix */}
        <p className="lg:hidden text-[12px] text-[#6E6E73] mb-3 flex items-center justify-between">
          <span>Swipe horizontally to compare all three models</span>
          <span aria-hidden="true" className="font-medium text-[#1D1D1F]">→</span>
        </p>
        <div className="relative -mx-6 lg:mx-0">
          <div className="overflow-x-auto px-6 lg:px-0">
            <div className="min-w-[740px]">
              {/* Model Selectors & Images */}
              <div className="grid grid-cols-4 gap-6 pb-8 border-b border-black/12">
                <div className="flex items-end text-[12px] text-[#6E6E73] pb-2">
                  Specification
                </div>
                {([0, 1, 2] as const).map((slotIdx) => {
                  const prod = selectedProducts[slotIdx];
                  return (
                    <div key={slotIdx} className="space-y-4">
                      <select
                        aria-label={`Select model ${slotIdx + 1}`}
                        value={selectedIds[slotIdx]}
                        onChange={(e) => updateSlot(slotIdx, e.target.value)}
                        className="w-full px-3 py-2 text-[13px] font-medium rounded-lg border border-black/15 bg-[#F5F5F7] cursor-pointer"
                      >
                        {macModels.map((m) => (
                          <option key={m.id} value={m.id}>{m.name}</option>
                        ))}
                      </select>
                      <Link to={`/products/${prod.slug}`} className="block aspect-[4/3] rounded-xl overflow-hidden bg-[#141418]">
                        <MediaFrame
                          src={prod.cardImage}
                          alt={prod.name}
                          className="w-full h-full hover:scale-[1.03] transition-transform duration-500"
                          theme={prod.surfaceTheme}
                          fallbackTitle={prod.name}
                        />
                      </Link>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[14px] font-medium tabular-nums">
                          {formatINR(prod.basePriceINR)}
                        </span>
                        <Link
                          to={`/products/${prod.slug}`}
                          className="px-3 py-1.5 text-[12px] font-medium bg-[#0071E3] hover:bg-[#0077ED] text-white rounded-full transition-colors whitespace-nowrap"
                        >
                          Configure
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Spec Rows */}
              <div className="divide-y divide-black/10">
                {rows.map((row) => {
                  const allSame = row.values.every((v) => v === row.values[0]);
                  return (
                    <div
                      key={row.label}
                      className={`py-5 grid grid-cols-4 gap-6 transition-colors ${
                        highlightDiffs && !allSame ? 'bg-[#0071E3]/[0.04] -mx-3 px-3 rounded-lg' : ''
                      } ${highlightDiffs && allSame ? 'opacity-40' : ''}`}
                    >
                      <div className="text-[13px] font-medium text-[#6E6E73]">{row.label}</div>
                      {row.values.map((val, i) => (
                        <div key={i} className="text-[14px] leading-relaxed tabular-nums">
                          {val}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-l from-white to-transparent"
          />
        </div>

        <p className="mt-10 text-[12px] text-[#6E6E73]">
          Prices shown are editable placeholder INR figures. Verify exact port counts and external display limits for your selected configuration before ordering.
        </p>
      </div>
    </div>
  );
}
