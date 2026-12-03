import { useMemo, useState } from 'react';
import { TranslationDict } from '../data/i18n';
import { LOGO_URL, PRODUCTS } from '../data/products';
import { BusinessProfile, Language, Product, QuotationItem, SavedQuotation } from '../types';
import { ProductImage } from './ProductImage';

interface QuotationViewProps {
  lang: Language;
  t: TranslationDict;
  profile: BusinessProfile;
  cart: Record<string, number>;
  initialCustomerName?: string;
  savedQuotations: SavedQuotation[];
  onSaveQuotation: (quote: SavedQuotation) => void;
  onDeleteQuotation: (id: string) => void;
  onConvertToSale: (quote: SavedQuotation) => void;
  onShowToast: (message: string) => void;
}

function generateQuoteNumber() {
  const now = new Date();
  const suffix = String(now.getTime()).slice(-4);
  return `QT-2569-${suffix}`;
}

export function QuotationView({
  lang,
  t,
  profile,
  cart,
  initialCustomerName = '',
  savedQuotations,
  onSaveQuotation,
  onDeleteQuotation,
  onConvertToSale,
  onShowToast,
}: QuotationViewProps) {
  const getProductName = (p: Product) => {
    if (lang === 'en') return p.nameEn;
    if (lang === 'mm') return p.nameMm;
    return p.name;
  };

  const buildItemsFromCart = (): QuotationItem[] => {
    const out: QuotationItem[] = [];
    for (const p of PRODUCTS) {
      const qty = cart[p.id] || 0;
      if (qty > 0) {
        out.push({
          productId: p.id,
          name: getProductName(p),
          pack: p.pack,
          qty,
          unitKg: p.unitKg,
          pricePerKg: p.price,
        });
      }
    }
    return out;
  };

  const [quoteNumber, setQuoteNumber] = useState<string>(() => generateQuoteNumber());
  const [customerName, setCustomerName] = useState(initialCustomerName || 'ร้านข้าวมันไก่เจ๊พร');
  const [customerPhone, setCustomerPhone] = useState('081-234-5678');
  const [deliveryAddress, setDeliveryAddress] = useState('ตลาดยิ่งเจริญ สะพานใหม่ กรุงเทพฯ');
  const [validityDays, setValidityDays] = useState(7);
  const [deliveryFee, setDeliveryFee] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState('ชำระเงินปลายทางหรือโอนเข้าบัญชีบริษัทก่อนส่งสินค้า');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[10].id);
  const [items, setItems] = useState<QuotationItem[]>(() => {
    const fromCart = buildItemsFromCart();
    if (fromCart.length > 0) return fromCart;
    return [
      {
        productId: PRODUCTS[11].id,
        name: PRODUCTS[11].name,
        pack: PRODUCTS[11].pack,
        qty: 4,
        unitKg: PRODUCTS[11].unitKg,
        pricePerKg: PRODUCTS[11].price,
      },
      {
        productId: PRODUCTS[7].id,
        name: PRODUCTS[7].name,
        pack: PRODUCTS[7].pack,
        qty: 2,
        unitKg: PRODUCTS[7].unitKg,
        pricePerKg: PRODUCTS[7].price,
      },
    ];
  });

  const cartHasItems = Object.values(cart).some((q) => q > 0);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.qty * item.unitKg * item.pricePerKg, 0);
    const totalKg = items.reduce((sum, item) => sum + item.qty * item.unitKg, 0);
    const grandTotal = Math.max(0, subtotal + deliveryFee - discount);
    return { subtotal, totalKg, grandTotal };
  }, [items, deliveryFee, discount]);

  const handleImportCart = () => {
    const next = buildItemsFromCart();
    if (next.length > 0) {
      setItems(next);
    }
  };

  const handleAddProduct = () => {
    const prod = PRODUCTS.find((p) => p.id === selectedProductId);
    if (!prod) return;
    setItems((prev) => {
      const existingIdx = prev.findIndex((i) => i.productId === prod.id);
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: prod.id,
          name: getProductName(prod),
          pack: prod.pack,
          qty: 1,
          unitKg: prod.unitKg,
          pricePerKg: prod.price,
        },
      ];
    });
  };

  const handleUpdateItem = (
    productId: string,
    field: 'qty' | 'pricePerKg',
    value: number
  ) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId) return item;
          if (field === 'qty') {
            return { ...item, qty: Math.max(0, value) };
          }
          return { ...item, pricePerKg: Math.max(0, value) };
        })
        .filter((item) => item.qty > 0)
    );
  };

  const buildCurrentQuotation = (): SavedQuotation => ({
    id: 'qt_' + Date.now(),
    quoteNumber,
    customerName: customerName.trim() || 'ลูกค้าทั่วไป',
    customerPhone: customerPhone.trim(),
    deliveryAddress: deliveryAddress.trim(),
    validityDays,
    deliveryFee,
    discount,
    notes: notes.trim(),
    items,
    totalAmount: totals.grandTotal,
    createdAt: '2 ธ.ค. 2569',
  });

  const handleCopyLineText = async () => {
    const lines = [
      `ใบเสนอราคา ${quoteNumber}`,
      `${profile.companyName}`,
      `ลูกค้า: ${customerName}`,
      customerPhone ? `โทร/LINE: ${customerPhone}` : '',
      '----------------------------',
      ...items.map(
        (i, idx) =>
          `${idx + 1}. ${i.name} x${i.qty} (${i.qty * i.unitKg} กก. @ ฿${i.pricePerKg}) = ฿${(
            i.qty *
            i.unitKg *
            i.pricePerKg
          ).toLocaleString('en-US')}`
      ),
      '----------------------------',
      deliveryFee > 0 ? `ค่าจัดส่ง: ฿${deliveryFee.toLocaleString('en-US')}` : '',
      discount > 0 ? `ส่วนลด: -฿${discount.toLocaleString('en-US')}` : '',
      `ยอดสุทธิ: ฿${totals.grandTotal.toLocaleString('en-US')}`,
      profile.bankAccount ? `โอนเงิน: ${profile.bankAccount}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      onShowToast(t.quoteCopiedToast);
    } catch {
      onShowToast(t.quoteCopiedToast);
    }
  };

  const handleSaveDraft = () => {
    if (items.length === 0) return;
    const quote = buildCurrentQuotation();
    onSaveQuotation(quote);
    setQuoteNumber(generateQuoteNumber());
    onShowToast(t.quoteSavedToast);
  };

  const handleConvert = () => {
    if (items.length === 0) return;
    onConvertToSale(buildCurrentQuotation());
    onShowToast(t.quoteConvertedToast);
  };

  const handleLoadSaved = (q: SavedQuotation) => {
    setQuoteNumber(q.quoteNumber);
    setCustomerName(q.customerName);
    setCustomerPhone(q.customerPhone);
    setDeliveryAddress(q.deliveryAddress);
    setValidityDays(q.validityDays);
    setDeliveryFee(q.deliveryFee);
    setDiscount(q.discount);
    setNotes(q.notes);
    setItems(q.items);
  };

  return (
    <div className="flex flex-col gap-gutter-lg pb-24">
      <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-headline-lg text-on-surface">{t.quoteTitle}</h2>
          <p className="font-body text-body-md text-on-surface-variant">{t.quoteSubtitle}</p>
        </div>

        {cartHasItems && (
          <button
            type="button"
            onClick={handleImportCart}
            className="min-h-[40px] self-start sm:self-auto inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-brand-gold text-on-brand-gold font-label text-label-sm hover:brightness-95 transition whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              shopping_cart_checkout
            </span>
            <span>{t.quoteImportCart}</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Quotation Form & Item Picker */}
        <section className="no-print lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">{t.quoteCustomerName}</span>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">{t.quoteCustomerPhone}</span>
              <input
                type="text"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface">{t.quoteDeliveryAddress}</span>
            <input
              type="text"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </label>

          <div className="grid grid-cols-3 gap-gutter-sm">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface truncate">{t.quoteValidity}</span>
              <input
                type="number"
                min="1"
                value={validityDays}
                onChange={(e) => setValidityDays(Math.max(1, Number(e.target.value) || 1))}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-sm py-gutter-xs font-mono text-body-md tabular-nums focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface truncate">{t.quoteDeliveryFee}</span>
              <input
                type="number"
                min="0"
                value={deliveryFee}
                onChange={(e) => setDeliveryFee(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-sm py-gutter-xs font-mono text-body-md tabular-nums focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface truncate">{t.quoteDiscount}</span>
              <input
                type="number"
                min="0"
                value={discount}
                onChange={(e) => setDiscount(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-sm py-gutter-xs font-mono text-body-md tabular-nums focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="pt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface">{t.quoteAddProduct}</span>
            <div className="flex items-center gap-gutter-sm">
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="flex-1 min-w-0 min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-sm py-gutter-xs font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {getProductName(p)} — ฿{p.price}/{t.perKg}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddProduct}
                className="min-h-[42px] px-gutter-md py-gutter-xs rounded-md bg-primary text-on-primary font-label text-label-sm hover:bg-primary-container transition-colors whitespace-nowrap shrink-0"
              >
                + {t.perUnit}
              </button>
            </div>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface">{t.quoteNotes}</span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
            />
          </label>
        </section>

        {/* Right: Official Quotation Document Preview */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="print-container bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
            {/* Document Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
              <div className="flex items-start gap-gutter-md">
                <ProductImage
                  src={LOGO_URL}
                  alt={profile.companyName}
                  fallbackIcon="storefront"
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold shrink-0"
                />
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-headline text-title-md text-primary">
                    {profile.companyName}
                  </h3>
                  <p className="font-body text-label-sm text-on-surface-variant">
                    {profile.address}
                  </p>
                  <p className="font-body text-label-sm text-on-surface-variant tabular-nums">
                    {profile.phone} · Tax ID: {profile.taxId}
                  </p>
                </div>
              </div>

              <div className="sm:text-right shrink-0">
                <p className="font-headline text-headline-md text-on-surface">
                  {t.quotePreviewHeading}
                </p>
                <p className="font-mono text-label-sm text-primary tabular-nums">
                  {t.quoteNumberLabel}: {quoteNumber}
                </p>
                <p className="font-label text-label-sm text-on-surface-variant">
                  {t.quoteDateLabel}: 2 ธ.ค. 2569 ({validityDays} วัน)
                </p>
              </div>
            </div>

            {/* Customer Info Block */}
            <div className="bg-surface-container-low rounded-md p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <div>
                <p className="font-label text-label-sm text-on-surface-variant">
                  {t.quoteCustomerName}
                </p>
                <p className="font-title text-title-md text-on-surface">
                  {customerName || '-'}
                </p>
                {deliveryAddress && (
                  <p className="font-body text-label-sm text-on-surface-variant">
                    {deliveryAddress}
                  </p>
                )}
              </div>
              {customerPhone && (
                <p className="font-mono text-label-sm text-on-surface tabular-nums">
                  {customerPhone}
                </p>
              )}
            </div>

            {/* Line Items Table */}
            {items.length === 0 ? (
              <div className="py-8 text-center font-body text-body-md text-on-surface-variant border border-dashed border-outline-variant rounded-md">
                {t.quoteNoItems}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-outline-variant font-label text-label-sm text-on-surface-variant">
                      <th className="py-2 pr-2">{t.quoteColItem}</th>
                      <th className="py-2 px-2 text-center">{t.quoteColQty}</th>
                      <th className="py-2 px-2 text-right">{t.quoteColPriceKg}</th>
                      <th className="py-2 pl-2 text-right">{t.quoteColTotal}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/60">
                    {items.map((item) => {
                      const lineTotal = item.qty * item.unitKg * item.pricePerKg;
                      return (
                        <tr key={item.productId} className="font-body text-body-md">
                          <td className="py-2.5 pr-2">
                            <p className="font-title text-body-md text-on-surface">{item.name}</p>
                            <p className="font-label text-label-sm text-on-surface-variant tabular-nums">
                              {item.pack} · {item.qty * item.unitKg} {t.kgUnit}
                            </p>
                          </td>
                          <td className="py-2.5 px-2 text-center">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                aria-label="Decrease"
                                onClick={() => handleUpdateItem(item.productId, 'qty', item.qty - 1)}
                                className="no-print w-7 h-7 rounded-full bg-surface-container text-on-surface text-label-sm hover:bg-surface-container-high"
                              >
                                −
                              </button>
                              <span className="font-mono text-mono-md w-7 text-center tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase"
                                onClick={() => handleUpdateItem(item.productId, 'qty', item.qty + 1)}
                                className="no-print w-7 h-7 rounded-full bg-surface-container text-on-surface text-label-sm hover:bg-surface-container-high"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="py-2.5 px-2 text-right">
                            <input
                              type="number"
                              min="0"
                              aria-label={`Price per kg for ${item.name}`}
                              value={item.pricePerKg}
                              onChange={(e) =>
                                handleUpdateItem(
                                  item.productId,
                                  'pricePerKg',
                                  Number(e.target.value) || 0
                                )
                              }
                              className="w-16 text-right font-mono text-body-md tabular-nums rounded border border-outline-variant bg-surface-container-lowest px-1.5 py-0.5 focus:border-primary focus:outline-none"
                            />
                          </td>
                          <td className="py-2.5 pl-2 text-right font-mono text-mono-md text-on-surface tabular-nums whitespace-nowrap">
                            ฿{lineTotal.toLocaleString('en-US')}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Totals & Payment Footer */}
            <div className="pt-gutter-md border-t border-outline-variant flex flex-col sm:flex-row justify-between gap-gutter-md">
              <div className="flex flex-col gap-1 max-w-sm">
                {profile.bankAccount && (
                  <p className="font-label text-label-sm text-on-surface">
                    {profile.bankAccount}
                  </p>
                )}
                {notes && (
                  <p className="font-body text-label-sm text-on-surface-variant">{notes}</p>
                )}
              </div>

              <div className="flex flex-col gap-1 min-w-[200px]">
                <div className="flex justify-between font-body text-body-md text-on-surface-variant">
                  <span>{t.quoteSubtotal}</span>
                  <span className="font-mono tabular-nums">
                    ฿{totals.subtotal.toLocaleString('en-US')}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <div className="flex justify-between font-body text-body-md text-on-surface-variant">
                    <span>{t.quoteDeliveryFee}</span>
                    <span className="font-mono tabular-nums">
                      +฿{deliveryFee.toLocaleString('en-US')}
                    </span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between font-body text-body-md text-success">
                    <span>{t.quoteDiscount}</span>
                    <span className="font-mono tabular-nums">
                      -฿{discount.toLocaleString('en-US')}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-2 mt-1 border-t border-outline-variant">
                  <span className="font-title text-title-md text-on-surface">
                    {t.quoteGrandTotal}
                  </span>
                  <span className="font-headline text-headline-lg text-primary tabular-nums">
                    ฿{totals.grandTotal.toLocaleString('en-US')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="no-print flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={handleCopyLineText}
              disabled={items.length === 0}
              className="min-h-[42px] inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-brand-gold text-on-brand-gold font-label text-label-sm hover:brightness-95 transition whitespace-nowrap disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                content_copy
              </span>
              <span>{t.quoteCopyLine}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              disabled={items.length === 0}
              className="min-h-[42px] inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-sm hover:bg-surface-container transition whitespace-nowrap disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                print
              </span>
              <span>{t.quotePrintPdf}</span>
            </button>

            <button
              type="button"
              onClick={handleSaveDraft}
              disabled={items.length === 0}
              className="min-h-[42px] inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-sm hover:bg-surface-container transition whitespace-nowrap disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                bookmark_add
              </span>
              <span>{t.quoteSaveHistory}</span>
            </button>

            <button
              type="button"
              onClick={handleConvert}
              disabled={items.length === 0}
              className="min-h-[42px] inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-primary-container transition whitespace-nowrap disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                point_of_sale
              </span>
              <span>{t.quoteConvertSale}</span>
            </button>
          </div>
        </section>
      </div>

      {/* Saved Quotations History */}
      {savedQuotations.length > 0 && (
        <section className="no-print flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-surface">{t.quoteHistoryTitle}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {savedQuotations.map((q) => (
              <article
                key={q.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md"
              >
                <button
                  type="button"
                  onClick={() => handleLoadSaved(q)}
                  className="text-left min-w-0 flex-1 hover:opacity-80 transition-opacity"
                >
                  <p className="font-mono text-label-sm text-primary tabular-nums">
                    {q.quoteNumber} · {q.createdAt}
                  </p>
                  <p className="font-title text-title-md text-on-surface truncate">
                    {q.customerName}
                  </p>
                  <p className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                    ฿{q.totalAmount.toLocaleString('en-US')} · {q.items.length} {t.perUnit}
                  </p>
                </button>
                <button
                  type="button"
                  aria-label="Delete quotation"
                  onClick={() => onDeleteQuotation(q.id)}
                  className="w-10 h-10 rounded-full text-outline hover:text-error hover:bg-error-container/50 flex items-center justify-center shrink-0"
                >
                  <span className="material-symbols-outlined text-[20px]">delete_outline</span>
                </button>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
