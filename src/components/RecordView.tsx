import { useMemo, useState } from 'react';
import { TranslationDict } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { Language, Product, ProductCategory, TransactionItem, TxType } from '../types';
import { ProductImage } from './ProductImage';

interface RecordViewProps {
  lang: Language;
  t: TranslationDict;
  cart: Record<string, number>;
  onUpdateQty: (productId: string, delta: number) => void;
  onClearCart: () => void;
  onSaveTransaction: (payload: {
    type: TxType;
    customer: string;
    customExpenseAmt: number;
    items: TransactionItem[];
    totalAmount: number;
    totalKg: number;
  }) => void;
  onSendToQuotation: (customerName: string) => void;
}

export function RecordView({
  lang,
  t,
  cart,
  onUpdateQty,
  onClearCart,
  onSaveTransaction,
  onSendToQuotation,
}: RecordViewProps) {
  const [txType, setTxType] = useState<TxType>('income');
  const [category, setCategory] = useState<ProductCategory>('all');
  const [customer, setCustomer] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [customExpenseAmt, setCustomExpenseAmt] = useState('');

  const getProductDisplayName = (p: Product) => {
    if (lang === 'en') return p.nameEn;
    if (lang === 'mm') return p.nameMm;
    return p.name;
  };

  const categoryCounts = useMemo(() => {
    return {
      all: PRODUCTS.length,
      fresh: PRODUCTS.filter((p) => p.cat === 'fresh').length,
      grilled: PRODUCTS.filter((p) => p.cat === 'grilled').length,
      promo: PRODUCTS.filter((p) => p.cat === 'promo').length,
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = category === 'all' || p.cat === category;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.nameMm.toLowerCase().includes(q) ||
        p.pack.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, searchQuery]);

  const cartSummary = useMemo(() => {
    let itemsTotal = 0;
    let totalKg = 0;
    let unitCount = 0;
    const items: TransactionItem[] = [];

    for (const p of PRODUCTS) {
      const qty = cart[p.id] || 0;
      if (qty > 0) {
        const subtotal = qty * p.price * p.unitKg;
        itemsTotal += subtotal;
        totalKg += qty * p.unitKg;
        unitCount += qty;
        items.push({
          productId: p.id,
          name: getProductDisplayName(p),
          qty,
          unitKg: p.unitKg,
          pricePerKg: p.price,
          subtotal,
        });
      }
    }

    const parsedExpense =
      txType === 'expense' ? Math.max(0, parseFloat(customExpenseAmt || '0') || 0) : 0;

    return {
      items,
      itemsTotal,
      parsedExpense,
      grandTotal: itemsTotal + parsedExpense,
      totalKg,
      unitCount,
    };
  }, [cart, customExpenseAmt, txType, lang]);

  const handleSave = () => {
    if (cartSummary.grandTotal <= 0) return;

    const fallbackCustomer =
      lang === 'en' ? 'Walk-in Customer' : lang === 'mm' ? 'ပုံမှန်ဖောက်သည်' : 'ลูกค้าทั่วไป';

    onSaveTransaction({
      type: txType,
      customer: customer.trim() || fallbackCustomer,
      customExpenseAmt: cartSummary.parsedExpense,
      items: cartSummary.items,
      totalAmount: cartSummary.grandTotal,
      totalKg: cartSummary.totalKg,
    });

    setCustomer('');
    setCustomExpenseAmt('');
    onClearCart();
  };

  return (
    <div className="flex flex-col gap-gutter-lg pb-36">
      <div>
        <h2 className="font-headline text-headline-lg text-on-surface">{t.pageTitle}</h2>
        <p className="font-body text-body-md text-on-surface-variant">{t.pageSubtitle}</p>
      </div>

      {/* Segmented Tabs: Income vs Expense */}
      <div
        role="tablist"
        aria-label="Transaction type"
        className="grid grid-cols-2 gap-gutter-xs p-gutter-xs rounded-full bg-surface-container border border-outline-variant"
      >
        <button
          type="button"
          role="tab"
          aria-selected={txType === 'income'}
          onClick={() => setTxType('income')}
          className={`min-h-[42px] py-gutter-sm px-gutter-md rounded-full font-label text-label-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
            txType === 'income'
              ? 'bg-primary text-on-primary'
              : 'text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          {t.tabIncome}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={txType === 'expense'}
          onClick={() => setTxType('expense')}
          className={`min-h-[42px] py-gutter-sm px-gutter-md rounded-full font-label text-label-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
            txType === 'expense'
              ? 'bg-primary text-on-primary'
              : 'text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          {t.tabExpense}
        </button>
      </div>

      {/* Customer / Note Input + Search */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-on-surface">{t.labelCustomer}</span>
          <input
            type="text"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            placeholder={t.placeholderCustomer}
            className="w-full min-h-[44px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-on-surface">{t.labelSearch}</span>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-3 text-outline text-[20px]"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.placeholderSearch}
              className="w-full min-h-[44px] rounded-md border border-outline-variant bg-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </label>
      </section>

      {/* Custom Expense Box (visible when expense tab selected) */}
      {txType === 'expense' && (
        <section className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-on-surface">{t.expenseBoxTitle}</h3>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={customExpenseAmt}
              onChange={(e) => setCustomExpenseAmt(e.target.value)}
              placeholder="0"
              className="w-full min-h-[48px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm font-mono text-headline-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">
              {t.expenseQuickLabel}
            </span>
            <div className="flex flex-wrap gap-gutter-sm">
              {t.expensePresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCustomer(preset)}
                  className="min-h-[36px] px-gutter-md py-1 rounded-md border border-outline-variant bg-surface-container-lowest hover:bg-surface-container text-on-surface font-label text-label-sm transition-colors whitespace-nowrap"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Category Filter Buttons */}
      <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs">
        {(
          [
            { id: 'all', label: `${t.catAll} (${categoryCounts.all})` },
            { id: 'fresh', label: `${t.catFresh} (${categoryCounts.fresh})` },
            { id: 'grilled', label: `${t.catGrilled} (${categoryCounts.grilled})` },
            { id: 'promo', label: `${t.catPromo} (${categoryCounts.promo})` },
          ] as { id: ProductCategory; label: string }[]
        ).map((catItem) => {
          const active = category === catItem.id;
          return (
            <button
              key={catItem.id}
              type="button"
              onClick={() => setCategory(catItem.id)}
              className={`min-h-[40px] px-gutter-md py-gutter-xs rounded-full font-label text-label-lg shrink-0 whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                active
                  ? 'bg-brand-gold text-on-brand-gold'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {catItem.label}
            </button>
          );
        })}
      </div>

      {/* Product Selection Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-8 text-center flex flex-col items-center gap-gutter-sm">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[32px] text-outline"
          >
            search_off
          </span>
          <p className="font-body text-body-md text-on-surface-variant">
            {t.noProductsFound}
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
          {filteredProducts.map((p) => {
            const qty = cart[p.id] || 0;
            const bagPrice = p.price * p.unitKg;
            const displayName = getProductDisplayName(p);
            return (
              <article
                key={p.id}
                className={`h-full bg-surface-container-lowest border rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-md transition-colors duration-150 ${
                  qty > 0 ? 'border-primary ring-1 ring-primary/20' : 'border-outline-variant'
                }`}
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div className="flex items-start gap-gutter-md min-w-0">
                    {p.img && (
                      <ProductImage
                        src={p.img}
                        alt={displayName}
                        className="w-12 h-12 rounded-md object-cover shrink-0 border border-outline-variant"
                      />
                    )}
                    <div className="min-w-0">
                      <h3 className="font-title text-title-md text-on-surface">
                        {displayName}
                      </h3>
                      {lang !== 'th' && (
                        <p className="font-body text-label-sm text-on-surface-variant/80 truncate">
                          {p.name}
                        </p>
                      )}
                      <p className="font-label text-label-sm text-on-surface-variant">
                        {p.pack}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-md text-primary tabular-nums shrink-0">
                    ฿{p.price}/{t.perKg}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant">
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    ฿{bagPrice.toLocaleString('en-US')} / {t.perUnit}
                  </span>
                  <div className="flex items-center gap-gutter-sm">
                    <button
                      type="button"
                      aria-label={`Decrease quantity for ${displayName}`}
                      onClick={() => onUpdateQty(p.id, -1)}
                      disabled={qty === 0}
                      className="w-10 h-10 rounded-full bg-surface-container text-on-surface font-label text-label-lg flex items-center justify-center transition-colors hover:bg-surface-container-high disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      −
                    </button>
                    <span className="font-mono text-mono-md w-7 text-center tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity for ${displayName}`}
                      onClick={() => onUpdateQty(p.id, 1)}
                      className="w-10 h-10 rounded-full bg-primary text-on-primary font-label text-label-lg flex items-center justify-center transition-colors hover:bg-primary-container active:scale-95"
                    >
                      +
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Sticky Checkout / Save Bar */}
      <div className="fixed bottom-[62px] inset-x-0 z-20 bg-surface-container-lowest border-t border-outline-variant px-gutter-lg py-gutter-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-gutter-sm">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-on-surface-variant font-label text-label-sm">
              <span className="truncate">{t.totalLabel}</span>
              {cartSummary.unitCount > 0 && (
                <span className="tabular-nums shrink-0">
                  · {cartSummary.unitCount} {t.perUnit} ({cartSummary.totalKg} {t.kgUnit})
                </span>
              )}
            </div>
            <p className="font-headline text-headline-lg text-primary tabular-nums">
              ฿{cartSummary.grandTotal.toLocaleString('en-US')}
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            {cartSummary.unitCount > 0 && (
              <>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="hidden sm:inline-flex min-h-[42px] items-center justify-center px-gutter-md py-gutter-sm rounded-full border border-outline-variant text-on-surface-variant font-label text-label-sm hover:bg-surface-container transition-colors whitespace-nowrap"
                >
                  {t.btnClear}
                </button>
                <button
                  type="button"
                  onClick={() => onSendToQuotation(customer.trim())}
                  className="hidden md:inline-flex min-h-[42px] items-center justify-center gap-1.5 px-gutter-md py-gutter-sm rounded-full bg-tertiary-container text-on-tertiary-container font-label text-label-sm hover:bg-brand-gold transition-colors whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    description
                  </span>
                  <span>{t.btnSendToQuote}</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={handleSave}
              disabled={cartSummary.grandTotal <= 0}
              className="min-h-[44px] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg sm:px-gutter-xl py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-primary-container active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                save
              </span>
              <span>{t.btnSave}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
