import { ChangeEvent, useRef, useState } from 'react';
import { TranslationDict } from '../data/i18n';
import { BusinessProfile, Language, SavedQuotation, Transaction } from '../types';

interface AccountViewProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationDict;
  profile: BusinessProfile;
  onSaveProfile: (profile: BusinessProfile) => void;
  transactions: Transaction[];
  savedQuotations: SavedQuotation[];
  onImportBackup: (data: {
    transactions?: Transaction[];
    quotations?: SavedQuotation[];
    profile?: BusinessProfile;
  }) => void;
  onResetDemoData: () => void;
  onShowToast: (message: string) => void;
}

export function AccountView({
  lang,
  onChangeLang,
  t,
  profile,
  onSaveProfile,
  transactions,
  savedQuotations,
  onImportBackup,
  onResetDemoData,
  onShowToast,
}: AccountViewProps) {
  const [form, setForm] = useState<BusinessProfile>(profile);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    onShowToast(t.profileSavedToast);
  };

  const handleExportJson = () => {
    const nowLabel = new Date().toLocaleString('th-TH');
    const updatedProfile = { ...form, lastBackupAt: nowLabel };
    setForm(updatedProfile);
    onSaveProfile(updatedProfile);

    const payload = {
      exportedAt: new Date().toISOString(),
      workspace: updatedProfile.branchName,
      profile: updatedProfile,
      transactions,
      quotations: savedQuotations,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kainamchok-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (parsed && (Array.isArray(parsed.transactions) || Array.isArray(parsed.quotations))) {
        onImportBackup({
          transactions: Array.isArray(parsed.transactions) ? parsed.transactions : undefined,
          quotations: Array.isArray(parsed.quotations) ? parsed.quotations : undefined,
          profile: parsed.profile || undefined,
        });
        if (parsed.profile) {
          setForm(parsed.profile);
        }
        onShowToast(t.backupRestoredToast);
      } else {
        onShowToast(t.invalidBackupToast);
      }
    } catch {
      onShowToast(t.invalidBackupToast);
    }
    e.target.value = '';
  };

  return (
    <div className="flex flex-col gap-gutter-lg pb-24">
      <div>
        <h2 className="font-headline text-headline-lg text-on-surface">{t.accountTitle}</h2>
        <p className="font-body text-body-md text-on-surface-variant">{t.accountSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Business Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <h3 className="font-title text-title-md text-on-surface pb-gutter-sm border-b border-outline-variant">
            {t.profileSection}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">{t.companyNameLabel}</span>
              <input
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">{t.branchNameLabel}</span>
              <input
                type="text"
                value={form.branchName}
                onChange={(e) => setForm({ ...form, branchName: e.target.value })}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">{t.emailLabel}</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">{t.phoneLabel}</span>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">{t.taxIdLabel}</span>
              <input
                type="text"
                value={form.taxId}
                onChange={(e) => setForm({ ...form, taxId: e.target.value })}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-mono text-body-md tabular-nums focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">{t.bankAccountLabel}</span>
              <input
                type="text"
                value={form.bankAccount}
                onChange={(e) => setForm({ ...form, bankAccount: e.target.value })}
                className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface">{t.addressLabel}</span>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full min-h-[42px] rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </label>

          <div className="pt-gutter-sm flex justify-end">
            <button
              type="submit"
              className="min-h-[44px] inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                save
              </span>
              <span>{t.saveProfile}</span>
            </button>
          </div>
        </form>

        {/* Right: Storage & Backup Controls */}
        <section className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-md text-on-surface pb-gutter-sm border-b border-outline-variant">
              {t.syncStatusSection}
            </h3>

            <dl className="grid grid-cols-2 gap-gutter-md">
              <div className="bg-surface-container-low rounded-md p-gutter-md">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  {t.localTransactionsCount}
                </dt>
                <dd className="font-headline text-headline-lg text-primary tabular-nums mt-1">
                  {transactions.length}
                </dd>
              </div>
              <div className="bg-surface-container-low rounded-md p-gutter-md">
                <dt className="font-label text-label-sm text-on-surface-variant">
                  {t.localQuotationsCount}
                </dt>
                <dd className="font-headline text-headline-lg text-on-surface tabular-nums mt-1">
                  {savedQuotations.length}
                </dd>
              </div>
            </dl>

            <div className="flex items-center justify-between text-label-sm font-label text-on-surface-variant">
              <span>{t.lastBackupLabel}</span>
              <span className="tabular-nums text-on-surface">
                {profile.lastBackupAt || t.neverBackedUp}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={handleExportJson}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-brand-gold text-on-brand-gold font-label text-label-lg hover:brightness-95 transition whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  cloud_download
                </span>
                <span>{t.exportJson}</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:bg-surface-container transition whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  upload_file
                </span>
                <span>{t.importJson}</span>
              </button>
            </div>
          </div>

          {/* Language & Reset Card */}
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-lg text-on-surface">
                {t.defaultLanguageLabel}
              </span>
              <div className="inline-flex items-center p-1 rounded-full bg-surface-container border border-outline-variant">
                {(['th', 'en', 'mm'] as Language[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    className={`min-h-[34px] px-3 rounded-full font-label text-label-sm transition-colors ${
                      lang === code
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-gutter-sm border-t border-outline-variant">
              <button
                type="button"
                onClick={() => {
                  if (!confirmReset) {
                    setConfirmReset(true);
                    setTimeout(() => setConfirmReset(false), 3500);
                  } else {
                    onResetDemoData();
                    setConfirmReset(false);
                  }
                }}
                className={`w-full min-h-[42px] rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                  confirmReset
                    ? 'bg-error text-on-error'
                    : 'border border-error/40 text-error hover:bg-error-container/40'
                }`}
              >
                {confirmReset ? t.resetConfirmText : t.resetDemoData}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
