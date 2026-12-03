import { useMemo, useState } from 'react';
import { TranslationDict } from '../data/i18n';
import { Transaction, TxType } from '../types';

interface SummaryViewProps {
  t: TranslationDict;
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
  onNavigateToRecord: () => void;
}

export function SummaryView({
  t,
  transactions,
  onDeleteTransaction,
  onNavigateToRecord,
}: SummaryViewProps) {
  const [typeFilter, setTypeFilter] = useState<'all' | TxType>('all');
  const [search, setSearch] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;
    let totalKg = 0;
    let incomeCount = 0;
    let expenseCount = 0;

    for (const tx of transactions) {
      if (tx.type === 'income') {
        income += tx.amount;
        incomeCount += 1;
        totalKg += tx.totalKg || 0;
      } else {
        expense += tx.amount;
        expenseCount += 1;
      }
    }

    const net = income - expense;
    const sumAbs = income + expense;
    const incomePct = sumAbs > 0 ? Math.round((income / sumAbs) * 100) : 50;
    const expensePct = sumAbs > 0 ? 100 - incomePct : 50;

    return {
      income,
      expense,
      net,
      totalKg,
      incomeCount,
      expenseCount,
      incomePct,
      expensePct,
    };
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((tx) => {
      const matchType = typeFilter === 'all' || tx.type === typeFilter;
      const matchQuery =
        !q ||
        tx.customer.toLowerCase().includes(q) ||
        tx.title.toLowerCase().includes(q) ||
        tx.date.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [transactions, typeFilter, search]);

  const handleExportCsv = () => {
    const headers = ['ID', 'Type', 'Customer', 'Items / Description', 'Total Kg', 'Amount (THB)', 'Date'];
    const rows = filteredTransactions.map((tx) => [
      tx.id,
      tx.type,
      `"${tx.customer.replace(/"/g, '""')}"`,
      `"${tx.title.replace(/"/g, '""')}"`,
      String(tx.totalKg || 0),
      String(tx.amount),
      `"${tx.date}"`,
    ]);
    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kainamchok-ledger-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-gutter-lg pb-24">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-headline-lg text-on-surface">{t.summaryTitle}</h2>
          <p className="font-body text-body-md text-on-surface-variant">{t.summarySubtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={filteredTransactions.length === 0}
          className="min-h-[40px] self-start sm:self-auto inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-sm hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 disabled:opacity-40"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            download
          </span>
          <span>{t.exportCsv}</span>
        </button>
      </div>

      {/* Top KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <article className="bg-primary text-on-primary rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-brand-gold">{t.netBalance}</span>
          <p className="font-headline text-headline-lg tabular-nums">
            {totals.net < 0 ? '-' : ''}฿{Math.abs(totals.net).toLocaleString('en-US')}
          </p>
          <span className="font-label text-label-sm text-on-primary/80 tabular-nums">
            {transactions.length} {t.entriesUnit}
          </span>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-success">{t.totalIncome}</span>
          <p className="font-headline text-headline-lg text-success tabular-nums">
            +฿{totals.income.toLocaleString('en-US')}
          </p>
          <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
            {totals.incomeCount} {t.entriesUnit}
          </span>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-error">{t.totalExpense}</span>
          <p className="font-headline text-headline-lg text-error tabular-nums">
            -฿{totals.expense.toLocaleString('en-US')}
          </p>
          <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
            {totals.expenseCount} {t.entriesUnit}
          </span>
        </article>

        <article className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-secondary">{t.totalVolume}</span>
          <p className="font-headline text-headline-lg text-on-surface tabular-nums">
            {totals.totalKg.toLocaleString('en-US')} {t.kgUnit}
          </p>
          <span className="font-label text-label-sm text-on-surface-variant">
            Co sale-PD
          </span>
        </article>
      </section>

      {/* Cashflow Ratio Bar */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between text-label-sm font-label">
          <span className="text-success tabular-nums">
            {t.incomeRatio} · {totals.incomePct}%
          </span>
          <span className="text-error tabular-nums">
            {t.expenseRatio} · {totals.expensePct}%
          </span>
        </div>
        <div className="h-3 w-full rounded-full bg-surface-container overflow-hidden flex">
          <div
            className="h-full bg-success transition-all duration-200"
            style={{ width: `${totals.incomePct}%` }}
          />
          <div
            className="h-full bg-error transition-all duration-200"
            style={{ width: `${totals.expensePct}%` }}
          />
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-md">
        <div
          role="tablist"
          aria-label="Filter ledger by type"
          className="inline-flex items-center gap-gutter-xs p-gutter-xs rounded-full bg-surface-container border border-outline-variant self-start"
        >
          {(
            [
              { id: 'all', label: t.filterAll },
              { id: 'income', label: t.filterIncome },
              { id: 'expense', label: t.filterExpense },
            ] as { id: 'all' | TxType; label: string }[]
          ).map((tab) => {
            const active = typeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTypeFilter(tab.id)}
                className={`min-h-[36px] px-gutter-md py-1 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative flex items-center sm:w-72">
          <span
            aria-hidden="true"
            className="material-symbols-outlined absolute left-3 text-outline text-[20px]"
          >
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchLedgerPlaceholder}
            className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </section>

      {/* Transaction Ledger List */}
      {filteredTransactions.length === 0 ? (
        <section className="bg-surface-container-low border border-outline-variant rounded-lg p-8 text-center flex flex-col items-center gap-gutter-md">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[40px] text-outline"
          >
            receipt_long
          </span>
          <div className="flex flex-col gap-gutter-xs max-w-md">
            <h3 className="font-title text-title-md text-on-surface">{t.emptyLedgerTitle}</h3>
            <p className="font-body text-body-md text-on-surface-variant">{t.emptyLedgerDesc}</p>
          </div>
          <button
            type="button"
            onClick={onNavigateToRecord}
            className="min-h-[42px] px-gutter-xl py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors"
          >
            {t.goToRecord}
          </button>
        </section>
      ) : (
        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg divide-y divide-outline-variant">
          {filteredTransactions.map((tx) => {
            const isIncome = tx.type === 'income';
            const isConfirming = confirmDeleteId === tx.id;
            return (
              <article
                key={tx.id}
                className="p-gutter-md sm:p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md hover:bg-surface-container-low/50 transition-colors"
              >
                <div className="flex items-start gap-gutter-md min-w-0">
                  <div
                    aria-hidden="true"
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      isIncome
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-error-container text-on-error-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {isIncome ? 'trending_up' : 'trending_down'}
                    </span>
                  </div>
                  <div className="min-w-0 flex flex-col gap-0.5">
                    <h3 className="font-title text-title-md text-on-surface truncate">
                      {tx.customer}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant break-words">
                      {tx.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 font-label text-label-sm text-outline">
                      <span>{isIncome ? t.filterIncome : t.filterExpense}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tx.date}</span>
                      {tx.totalKg ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {tx.totalKg} {t.kgUnit}
                          </span>
                        </>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-gutter-md shrink-0 pl-14 sm:pl-0">
                  <span
                    className={`font-mono text-headline-md tabular-nums ${
                      isIncome ? 'text-success' : 'text-error'
                    }`}
                  >
                    {isIncome ? '+' : '-'}฿{tx.amount.toLocaleString('en-US')}
                  </span>

                  {isConfirming ? (
                    <div className="flex items-center gap-gutter-xs">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteTransaction(tx.id);
                          setConfirmDeleteId(null);
                        }}
                        className="min-h-[36px] px-gutter-sm py-1 rounded-md bg-error text-on-error font-label text-label-sm whitespace-nowrap"
                      >
                        {t.deleteAction}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="min-h-[36px] px-gutter-sm py-1 rounded-md bg-surface-container text-on-surface font-label text-label-sm whitespace-nowrap"
                      >
                        {t.cancelAction}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      aria-label={t.deleteAction}
                      onClick={() => setConfirmDeleteId(tx.id)}
                      className="w-10 h-10 rounded-full text-outline hover:text-error hover:bg-error-container/50 flex items-center justify-center transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">delete_outline</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
