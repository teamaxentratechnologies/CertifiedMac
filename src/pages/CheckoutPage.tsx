import { useState, type FormEvent } from 'react';
import { CheckCircle2, Info, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { Link } from '../hooks/useRouter';
import { formatINR } from '../utils/format';
import { isValidIndianMobile } from '../utils/validation';
import { MediaFrame } from '../components/ui/MediaFrame';

interface OrderReceipt {
  orderId: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  deliveryMethod: string;
  totalINR: number;
  itemCount: number;
  items: { name: string; finishName: string; configLabel: string; quantity: number; lineTotal: number }[];
}

export function CheckoutPage() {
  const { items, subtotalINR, updateQuantity, removeItem, clearBag } = useCart();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'priority'>('standard');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const safeSubtotalINR = Number.isFinite(subtotalINR) && subtotalINR >= 0 ? subtotalINR : 0;
  const deliveryFee = deliveryMethod === 'priority' ? 1500 : 0;
  const rawTotalINR = safeSubtotalINR + (items.length > 0 ? deliveryFee : 0);
  const totalINR = Number.isFinite(rawTotalINR) && rawTotalINR >= 0 ? rawTotalINR : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (items.length === 0) {
      setFormError('Your shopping bag is currently empty.');
      return;
    }
    if (!fullName.trim() || !email.trim() || !phone.trim() || !address.trim() || !city.trim() || !pincode.trim()) {
      setFormError('Please complete all required customer and delivery fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!isValidIndianMobile(phone)) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      setFormError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    const orderNum = `CM-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceipt({
      orderId: orderNum,
      customerName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      state: stateName.trim() || '—',
      pincode: pincode.trim(),
      deliveryMethod: deliveryMethod === 'priority' ? 'Priority Courier (Placeholder)' : 'Standard Delivery (Placeholder)',
      totalINR,
      itemCount: items.reduce((a, i) => a + i.quantity, 0),
      items: items.map((i) => ({
        name: i.name,
        finishName: i.finishName,
        configLabel: i.configLabel,
        quantity: i.quantity,
        lineTotal: i.unitPriceINR * i.quantity,
      })),
    });
    clearBag();
  };

  if (receipt) {
    return (
      <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen pt-28 pb-24">
        <div className="max-w-[720px] mx-auto px-6">
          <div className="bg-white rounded-2xl border border-black/[0.06] p-8 sm:p-10">
            <div className="flex items-center gap-3 text-[#0071E3] mb-4">
              <CheckCircle2 className="w-7 h-7" strokeWidth={1.6} />
              <span className="text-[12px] uppercase tracking-[0.14em] font-medium">Demo Order Recorded</span>
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-tight">
              Thank you, {receipt.customerName}.
            </h1>
            <p className="mt-2 text-[14px] text-[#6E6E73] leading-relaxed">
              This is a <strong>Demo Mode</strong> order confirmation preview. No payment has been processed and no card details were collected.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-black/10 text-[13px]">
              <div>
                <div className="text-[#6E6E73]">Reference ID</div>
                <div className="font-mono font-medium mt-0.5">{receipt.orderId}</div>
              </div>
              <div>
                <div className="text-[#6E6E73]">Delivery Option</div>
                <div className="font-medium mt-0.5">{receipt.deliveryMethod}</div>
              </div>
              <div>
                <div className="text-[#6E6E73]">Contact</div>
                <div className="mt-0.5">{receipt.email} · {receipt.phone}</div>
              </div>
              <div>
                <div className="text-[#6E6E73]">Delivery Address</div>
                <div className="mt-0.5">{receipt.address}, {receipt.city}, {receipt.state} — {receipt.pincode}</div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {receipt.items.map((item, idx) => (
                <div key={idx} className="flex items-start justify-between gap-4 text-[14px]">
                  <div>
                    <div className="font-medium">{item.name} × {item.quantity}</div>
                    <div className="text-[12px] text-[#6E6E73]">{item.finishName} · {item.configLabel}</div>
                  </div>
                  <div className="font-mono tabular-nums">{formatINR(item.lineTotal)}</div>
                </div>
              ))}
              <div className="pt-4 border-t border-black/10 flex items-baseline justify-between">
                <span className="font-medium">Demo Total (Indicative INR)</span>
                <span className="font-mono text-xl font-semibold tabular-nums">{formatINR(receipt.totalINR)}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/store"
                className="px-5 py-2.5 rounded-lg bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium transition-colors"
              >
                Continue Exploring
              </Link>
              <Link
                to="/"
                className="px-5 py-2.5 rounded-lg border border-black/12 hover:bg-black/5 text-[13px] font-medium transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen pt-24 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-[12px] tracking-[0.16em] uppercase text-[#6E6E73] mb-2">
            Shopping Bag & Checkout
          </p>
          <h1 className="font-display text-[clamp(2rem,3.8vw,3rem)] font-semibold tracking-[-0.03em]">
            Review Your Order.
          </h1>
        </div>

        {/* Clear Demo Mode Notice */}
        <div className="mb-8 p-4 rounded-xl bg-white border border-black/10 flex items-start gap-3 text-[13px] text-[#424245]">
          <Info className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
          <p>
            <strong>Demo Checkout Mode:</strong> No payment gateway is connected. Submitting this form generates a preview order confirmation only — no real charge occurs and no sensitive payment credentials are collected or stored.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-black/[0.06] py-24 px-6 text-center">
            <ShoppingBag className="w-10 h-10 text-[#1D1D1F]/25 mx-auto mb-4" strokeWidth={1.3} />
            <h2 className="font-display text-2xl font-semibold">Your bag is empty</h2>
            <p className="mt-2 text-[14px] text-[#6E6E73]">
              Explore MacBook Air, MacBook Pro, iMac, Mac mini, or accessories to begin.
            </p>
            <Link
              to="/store"
              className="mt-6 inline-block px-6 py-3 bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium rounded-lg transition-colors"
            >
              Browse Store
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Customer & Delivery Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-2xl border border-black/[0.06] p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold">Customer & Delivery Details</h2>
                <p className="text-[13px] text-[#6E6E73] mt-1">
                  Enter contact and shipping details to preview the order summary.
                </p>
              </div>

              {formError && (
                <div role="alert" className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-[13px] text-red-700">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="chk-name" className="block text-[12px] font-medium mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-[14px] rounded-lg border border-black/15 focus:border-[#0071E3] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-email" className="block text-[12px] font-medium mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-[14px] rounded-lg border border-black/15 focus:border-[#0071E3] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-phone" className="block text-[12px] font-medium mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3.5 py-2.5 text-[14px] rounded-lg border border-black/15 focus:border-[#0071E3] outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="chk-address" className="block text-[12px] font-medium mb-1.5">
                    Street Address / Building *
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Flat / House No., Street, Landmark"
                    className="w-full px-3.5 py-2.5 text-[14px] rounded-lg border border-black/15 focus:border-[#0071E3] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-city" className="block text-[12px] font-medium mb-1.5">
                    City *
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full px-3.5 py-2.5 text-[14px] rounded-lg border border-black/15 focus:border-[#0071E3] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-state" className="block text-[12px] font-medium mb-1.5">
                    State
                  </label>
                  <input
                    id="chk-state"
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="State"
                    className="w-full px-3.5 py-2.5 text-[14px] rounded-lg border border-black/15 focus:border-[#0071E3] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-pin" className="block text-[12px] font-medium mb-1.5">
                    PIN Code (6 digits) *
                  </label>
                  <input
                    id="chk-pin"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="400001"
                    className="w-full px-3.5 py-2.5 text-[14px] font-mono rounded-lg border border-black/15 focus:border-[#0071E3] outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-black/10">
                <p className="text-[13px] font-medium mb-3">Delivery Preference (Placeholder)</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('standard')}
                    className={`p-4 text-left rounded-xl border transition-all cursor-pointer ${
                      deliveryMethod === 'standard' ? 'border-[#0071E3] bg-[#0071E3]/5' : 'border-black/12'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[13px] font-medium">
                      <span>Standard Delivery</span>
                      <span className="font-mono">₹0</span>
                    </div>
                    <p className="text-[11px] text-[#6E6E73] mt-1">Estimated window confirmed on launch</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('priority')}
                    className={`p-4 text-left rounded-xl border transition-all cursor-pointer ${
                      deliveryMethod === 'priority' ? 'border-[#0071E3] bg-[#0071E3]/5' : 'border-black/12'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[13px] font-medium">
                      <span>Priority Courier</span>
                      <span className="font-mono">{formatINR(1500)}</span>
                    </div>
                    <p className="text-[11px] text-[#6E6E73] mt-1">Placeholder expedited estimate</p>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium transition-colors cursor-pointer"
              >
                Place Demo Order — {formatINR(totalINR)}
              </button>
            </form>

            {/* Order Summary Right */}
            <aside className="lg:col-span-5 bg-white rounded-2xl border border-black/[0.06] p-6 sm:p-8 lg:sticky lg:top-20">
              <h2 className="font-display text-xl font-semibold mb-6">Order Summary</h2>
              <ul className="divide-y divide-black/10">
                {items.map((item) => (
                  <li key={item.key} className="py-4 first:pt-0 flex gap-3.5">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F5F5F7] shrink-0">
                      <MediaFrame src={item.image} alt={item.name} className="w-full h-full" theme={item.surfaceTheme} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-display text-[14px] font-semibold leading-snug">{item.name}</span>
                        <span className="font-mono text-[13px] tabular-nums shrink-0">
                          {formatINR(item.unitPriceINR * item.quantity)}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#6E6E73] mt-0.5">{item.finishName}</p>
                      <p className="text-[11px] text-[#6E6E73] leading-snug">{item.configLabel}</p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-black/12 rounded-md">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-6 h-6 inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-[11px] font-mono tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-6 h-6 inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="text-[11px] text-[#6E6E73] hover:text-red-600 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-black/10 space-y-2.5 text-[14px]">
                <div className="flex justify-between text-[#6E6E73]">
                  <span>Subtotal (indicative)</span>
                  <span className="font-mono tabular-nums">{formatINR(subtotalINR)}</span>
                </div>
                <div className="flex justify-between text-[#6E6E73]">
                  <span>Delivery</span>
                  <span className="font-mono tabular-nums">{deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}</span>
                </div>
                <div className="pt-3 border-t border-black/10 flex justify-between items-baseline">
                  <span className="font-semibold">Total</span>
                  <span className="font-mono text-xl font-semibold tabular-nums">{formatINR(totalINR)}</span>
                </div>
              </div>

              <p className="mt-4 text-[11px] text-[#6E6E73] leading-relaxed">
                Integrate your payment gateway (e.g., Razorpay/Stripe) and live GST invoicing API in production.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
