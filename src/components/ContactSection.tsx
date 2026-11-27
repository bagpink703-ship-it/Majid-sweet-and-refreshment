import { useEffect, useState, FormEvent } from 'react';
import {
  Phone,
  MessageCircle,
  Facebook,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import {
  CONTACT_INFO,
  SWEETS_PRODUCTS,
  buildCustomOrderWhatsAppUrl,
  buildGeneralWhatsAppUrl,
} from '../data/sweets';

interface ContactSectionProps {
  selectedSweetName: string;
}

const QUICK_QUANTITIES = ['0.5 kg', '1 kg', '2 kg', '3 kg', '5 kg'];

export function ContactSection({ selectedSweetName }: ContactSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [sweetName, setSweetName] = useState(selectedSweetName || SWEETS_PRODUCTS[0].name);
  const [quantity, setQuantity] = useState('1 kg');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<{
    waUrl: string;
    summary: string;
  } | null>(null);

  useEffect(() => {
    if (selectedSweetName) {
      setSweetName(selectedSweetName);
      setSubmittedOrder(null);
    }
  }, [selectedSweetName]);

  const selectedProduct = SWEETS_PRODUCTS.find((p) => p.name === sweetName);

  function computeEstimatedPrice(): string | null {
    if (!selectedProduct) return null;
    const match = quantity.trim().match(/^(\d+(?:\.\d+)?)\s*kg$/i);
    if (!match) return null;
    const kg = parseFloat(match[1]);
    if (Number.isNaN(kg) || kg <= 0) return null;
    const total = Math.round(kg * selectedProduct.pricePerKg);
    return `Rs. ${total.toLocaleString('en-PK')}`;
  }

  const estimatedTotal = computeEstimatedPrice();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (!customerName.trim()) {
      setErrorMsg('Please enter your name so we know who is ordering.');
      return;
    }

    if (!quantity.trim()) {
      setErrorMsg('Please specify the quantity you would like to order.');
      return;
    }

    const waUrl = buildCustomOrderWhatsAppUrl({
      customerName,
      sweetName,
      quantity,
      message,
    });

    setSubmittedOrder({
      waUrl,
      summary: `${quantity.trim()} of ${sweetName} for ${customerName.trim()}`,
    });

    // Launch WhatsApp via a clean programmatic anchor element
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  return (
    <section id="contact" className="bg-pakistani-jali-cream py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Phone, WhatsApp, Facebook & Address */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#4B1E78] mb-2">
              Direct Ordering
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#26113D] leading-tight text-balance">
              Order by Phone or WhatsApp
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#56416B]">
              Have a question about weights, assorted packs, or today&apos;s fresh
              batch? Call us directly, message us on WhatsApp, or visit our Facebook
              page.
            </p>

            {/* Direct Contact, Facebook & Address Cards */}
            <div className="mt-8 space-y-4">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-4 p-5 rounded-2xl bg-[#FFFDF7] shadow-[0_8px_28px_rgba(75,30,120,0.06)] hover:shadow-[0_12px_32px_rgba(75,30,120,0.11)] transition-all duration-200 min-h-[76px]"
              >
                <div className="w-12 h-12 rounded-xl bg-[#4B1E78] text-[#FFF8E7] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#56416B]">
                    Phone Number (Click to Call)
                  </p>
                  <p className="text-xl font-bold text-[#26113D] tabular-nums mt-0.5">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-[#FFFDF7] shadow-[0_8px_28px_rgba(75,30,120,0.06)] hover:shadow-[0_12px_32px_rgba(75,30,120,0.11)] transition-all duration-200 min-h-[76px]"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FFD60A] text-[#26113D] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#56416B]">
                    WhatsApp Orders
                  </p>
                  <p className="text-xl font-bold text-[#26113D] tabular-nums mt-0.5">
                    {CONTACT_INFO.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-[#FFFDF7] shadow-[0_8px_28px_rgba(75,30,120,0.06)] hover:shadow-[0_12px_32px_rgba(75,30,120,0.11)] transition-all duration-200 min-h-[76px]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#4B1E78]/10 text-[#4B1E78] flex items-center justify-center shrink-0">
                    <Facebook className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#56416B]">
                      Official Facebook Page
                    </p>
                    <p className="text-base sm:text-lg font-bold text-[#26113D] mt-0.5">
                      {CONTACT_INFO.facebookLabel}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#4B1E78] shrink-0" aria-hidden="true" />
              </a>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#FFFDF7] shadow-[0_8px_28px_rgba(75,30,120,0.06)]">
                <div className="w-12 h-12 rounded-xl bg-[#4B1E78]/10 text-[#4B1E78] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#56416B]">
                    Address
                  </p>
                  <p className="text-base sm:text-lg font-bold text-[#26113D] mt-0.5 leading-snug">
                    {CONTACT_INFO.addressDisplay}
                  </p>
                </div>
              </div>
            </div>

            {/* Simple Price Reference Table */}
            <div className="mt-8 pt-6 border-t border-[#4B1E78]/12">
              <h3 className="font-display text-xl font-semibold text-[#26113D] mb-3">
                Price Summary (Per kg)
              </h3>
              <dl className="space-y-2 text-sm">
                {SWEETS_PRODUCTS.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-1.5 border-b border-[#4B1E78]/8 last:border-b-0"
                  >
                    <dt className="text-[#26113D] font-medium">{item.name}</dt>
                    <dd className="font-bold text-[#4B1E78] tabular-nums">
                      {item.priceFormatted}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: WhatsApp Order Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFFDF7] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_14px_40px_rgba(75,30,120,0.08)]">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#26113D]">
                Quick WhatsApp Order Form
              </h3>
              <p className="mt-1.5 text-sm text-[#56416B]">
                Fill in your details below and your order opens ready to send in
                WhatsApp.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Name */}
                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-sm font-semibold text-[#26113D] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FFF8E7]/65 border border-[#4B1E78]/20 text-[#26113D] placeholder:text-[#56416B]/60 focus:border-[#4B1E78] focus:bg-[#FFFDF7] focus:outline-none transition-colors"
                  />
                </div>

                {/* Sweet Selection */}
                <div>
                  <label
                    htmlFor="order-sweet"
                    className="block text-sm font-semibold text-[#26113D] mb-1.5"
                  >
                    Select Sweet
                  </label>
                  <select
                    id="order-sweet"
                    value={sweetName}
                    onChange={(e) => setSweetName(e.target.value)}
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FFF8E7]/65 border border-[#4B1E78]/20 text-[#26113D] focus:border-[#4B1E78] focus:bg-[#FFFDF7] focus:outline-none transition-colors"
                  >
                    {SWEETS_PRODUCTS.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name} — {item.priceFormatted}
                      </option>
                    ))}
                    <option value="Mixed Assortment (Revari, Gajak & Sohan Halwa)">
                      Mixed Assortment (Custom Request)
                    </option>
                  </select>
                </div>

                {/* Quantity */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="order-quantity"
                      className="block text-sm font-semibold text-[#26113D]"
                    >
                      Quantity
                    </label>
                    {estimatedTotal && (
                      <span className="text-xs font-semibold text-[#4B1E78] tabular-nums">
                        Estimated: {estimatedTotal}
                      </span>
                    )}
                  </div>

                  {/* Quick Weight Buttons */}
                  <div className="flex flex-wrap gap-2 mb-2.5">
                    {QUICK_QUANTITIES.map((q) => {
                      const active = quantity.trim().toLowerCase() === q;
                      return (
                        <button
                          key={q}
                          type="button"
                          onClick={() => setQuantity(q)}
                          className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold tabular-nums transition-colors ${
                            active
                              ? 'bg-[#4B1E78] text-[#FFF8E7]'
                              : 'bg-[#4B1E78]/8 text-[#26113D] hover:bg-[#4B1E78]/15'
                          }`}
                        >
                          {q}
                        </button>
                      );
                    })}
                  </div>

                  <input
                    id="order-quantity"
                    type="text"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g., 1 kg, 2 kg, or 500g"
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FFF8E7]/65 border border-[#4B1E78]/20 text-[#26113D] placeholder:text-[#56416B]/60 focus:border-[#4B1E78] focus:bg-[#FFFDF7] focus:outline-none transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="order-message"
                    className="block text-sm font-semibold text-[#26113D] mb-1.5"
                  >
                    Message or Notes (Optional)
                  </label>
                  <textarea
                    id="order-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share preferred time or packing requests..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FFF8E7]/65 border border-[#4B1E78]/20 text-[#26113D] placeholder:text-[#56416B]/60 focus:border-[#4B1E78] focus:bg-[#FFFDF7] focus:outline-none transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3.5 rounded-xl bg-[#FFD60A] text-[#26113D] text-base font-bold hover:bg-[#f2c900] transition-colors duration-200 shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Send Order on WhatsApp</span>
                </button>
              </form>

              {/* Post-Submit Confirmation & Direct Backup Link */}
              {submittedOrder && (
                <div
                  role="status"
                  className="mt-6 p-4 sm:p-5 rounded-xl bg-[#4B1E78]/6 border border-[#4B1E78]/20"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#4B1E78] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-[#26113D]">
                        WhatsApp Order Ready
                      </p>
                      <p className="text-sm text-[#56416B] mt-1">
                        {submittedOrder.summary}. If WhatsApp did not open
                        automatically, tap below to send your order message.
                      </p>
                      <a
                        href={submittedOrder.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#4B1E78] text-[#FFF8E7] text-sm font-semibold hover:bg-[#361259] transition-colors"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
