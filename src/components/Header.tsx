import { LOGO_URL } from '../data/products';
import { TranslationDict } from '../data/i18n';
import { Language } from '../types';
import { ProductImage } from './ProductImage';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationDict;
  branchName: string;
}

export function Header({ lang, onChangeLang, t, branchName }: HeaderProps) {
  return (
    <header className="relative md:sticky md:top-0 z-30 bg-primary text-on-primary px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm border-b border-primary-container">
      <div className="flex items-center gap-gutter-md min-w-0">
        <ProductImage
          src={LOGO_URL}
          alt={t.brandName}
          fallbackIcon="storefront"
          className="w-10 h-10 rounded-full object-cover border-2 border-brand-gold shrink-0 bg-surface-container-lowest"
        />
        <div className="min-w-0">
          <h1 className="font-headline text-title-md text-on-primary truncate">
            {t.brandName}
          </h1>
          <p className="font-label text-label-sm text-brand-gold truncate">
            {branchName || t.subBrand}
          </p>
        </div>
      </div>

      <div
        role="group"
        aria-label="Language switcher"
        className="inline-flex items-center p-gutter-xs rounded-full bg-primary-container border border-brand-gold/40 shrink-0"
      >
        {(['th', 'en', 'mm'] as Language[]).map((code) => {
          const active = lang === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => onChangeLang(code)}
              aria-pressed={active}
              className={`min-h-[32px] px-2.5 py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold ${
                active
                  ? 'bg-brand-gold text-on-brand-gold'
                  : 'text-on-primary hover:bg-primary/60'
              }`}
            >
              {code.toUpperCase()}
            </button>
          );
        })}
      </div>
    </header>
  );
}
