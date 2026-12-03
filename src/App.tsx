import { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { QuotationView } from './components/QuotationView';
import { RecordView } from './components/RecordView';
import { SummaryView } from './components/SummaryView';
import { AccountView } from './components/AccountView';
import { I18N } from './data/i18n';
import { DEFAULT_PROFILE, INITIAL_TRANSACTIONS } from './data/products';
import {
  BusinessProfile,
  Language,
  SavedQuotation,
  TabId,
  Transaction,
  TransactionItem,
  TxType,
} from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('knc_lang');
      if (saved === 'th' || saved === 'en' || saved === 'mm') return saved;
    } catch {
      // ignore storage errors
    }
    return 'th';
  });

  const [activeTab, setActiveTab] = useState<TabId>('record');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [quoteCustomerSeed, setQuoteCustomerSeed] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    readStorage<Transaction[]>('knc_transactions', INITIAL_TRANSACTIONS)
  );
  const [savedQuotations, setSavedQuotations] = useState<SavedQuotation[]>(() =>
    readStorage<SavedQuotation[]>('knc_quotations', [])
  );
  const [profile, setProfile] = useState<BusinessProfile>(() =>
    readStorage<BusinessProfile>('knc_profile', DEFAULT_PROFILE)
  );

  const t = I18N[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'mm' ? 'my' : lang;
    try {
      localStorage.setItem('knc_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('knc_transactions', JSON.stringify(transactions));
    } catch {
      // ignore
    }
  }, [transactions]);

  useEffect(() => {
    try {
      localStorage.setItem('knc_quotations', JSON.stringify(savedQuotations));
    } catch {
      // ignore
    }
  }, [savedQuotations]);

  useEffect(() => {
    try {
      localStorage.setItem('knc_profile', JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2600);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[productId] || 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: next };
    });
  };

  const handleClearCart = () => setCart({});

  const handleSaveTransaction = (payload: {
    type: TxType;
    customer: string;
    customExpenseAmt: number;
    items: TransactionItem[];
    totalAmount: number;
    totalKg: number;
  }) => {
    const titleParts = payload.items.map((i) => `${i.name} x${i.qty}`);
    if (payload.customExpenseAmt > 0 && titleParts.length === 0) {
      titleParts.push(
        lang === 'en'
          ? 'General Expense'
          : lang === 'mm'
            ? 'အထွေထွေကုန်ကျစရိတ်'
            : 'ค่าใช้จ่ายทั่วไป'
      );
    }

    const entry: Transaction = {
      id: 'tx_' + Date.now(),
      type: payload.type,
      title: titleParts.join(', '),
      customer: payload.customer,
      amount: payload.totalAmount,
      totalKg: payload.totalKg,
      items: payload.items,
      date: '2 ธ.ค. 2569',
      isoDate: new Date().toISOString().slice(0, 10),
      isUser: true,
    };

    setTransactions((prev) => [entry, ...prev]);
    showToast(t.toastSaved);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  const handleSendToQuotation = (customerName: string) => {
    setQuoteCustomerSeed(customerName);
    setActiveTab('quotation');
  };

  const handleSaveQuotation = (quote: SavedQuotation) => {
    setSavedQuotations((prev) => [quote, ...prev]);
  };

  const handleDeleteQuotation = (id: string) => {
    setSavedQuotations((prev) => prev.filter((q) => q.id !== id));
  };

  const handleConvertQuotationToSale = (quote: SavedQuotation) => {
    const totalKg = quote.items.reduce((sum, i) => sum + i.qty * i.unitKg, 0);
    const entry: Transaction = {
      id: 'tx_' + Date.now(),
      type: 'income',
      title: `${quote.quoteNumber}: ` + quote.items.map((i) => `${i.name} x${i.qty}`).join(', '),
      customer: quote.customerName,
      amount: quote.totalAmount,
      totalKg,
      date: quote.createdAt,
      isoDate: new Date().toISOString().slice(0, 10),
      isUser: true,
    };
    setTransactions((prev) => [entry, ...prev]);
  };

  const handleImportBackup = (data: {
    transactions?: Transaction[];
    quotations?: SavedQuotation[];
    profile?: BusinessProfile;
  }) => {
    if (data.transactions) setTransactions(data.transactions);
    if (data.quotations) setSavedQuotations(data.quotations);
    if (data.profile) setProfile(data.profile);
  };

  const handleResetDemoData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setSavedQuotations([]);
    setProfile(DEFAULT_PROFILE);
    showToast(t.toastSaved);
  };

  return (
    <div className="min-h-screen flex flex-col max-w-5xl mx-auto bg-surface">
      <Header
        lang={lang}
        onChangeLang={setLang}
        t={t}
        branchName={profile.branchName}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed top-20 inset-x-4 max-w-md mx-auto z-40 bg-success text-on-success rounded-lg px-gutter-lg py-gutter-md flex items-center gap-gutter-sm shadow-md"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            check_circle
          </span>
          <span className="font-label text-label-lg">{toastMessage}</span>
        </div>
      )}

      <main className="flex-1 px-gutter-lg py-gutter-lg">
        {activeTab === 'record' && (
          <RecordView
            lang={lang}
            t={t}
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onClearCart={handleClearCart}
            onSaveTransaction={handleSaveTransaction}
            onSendToQuotation={handleSendToQuotation}
          />
        )}

        {activeTab === 'summary' && (
          <SummaryView
            t={t}
            transactions={transactions}
            onDeleteTransaction={handleDeleteTransaction}
            onNavigateToRecord={() => setActiveTab('record')}
          />
        )}

        {activeTab === 'quotation' && (
          <QuotationView
            lang={lang}
            t={t}
            profile={profile}
            cart={cart}
            initialCustomerName={quoteCustomerSeed}
            savedQuotations={savedQuotations}
            onSaveQuotation={handleSaveQuotation}
            onDeleteQuotation={handleDeleteQuotation}
            onConvertToSale={handleConvertQuotationToSale}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'account' && (
          <AccountView
            lang={lang}
            onChangeLang={setLang}
            t={t}
            profile={profile}
            onSaveProfile={setProfile}
            transactions={transactions}
            savedQuotations={savedQuotations}
            onImportBackup={handleImportBackup}
            onResetDemoData={handleResetDemoData}
            onShowToast={showToast}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} t={t} />
    </div>
  );
}
