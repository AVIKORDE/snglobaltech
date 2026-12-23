import { useEffect, useRef, useState } from 'react';
import { Check, Languages } from 'lucide-react';
import { LANGUAGES, getCurrentLanguage, setLanguage } from '../../services/translate';
import './LanguageSwitcher.css';

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = getCurrentLanguage();
  const currentLang = LANGUAGES.find((l) => l.code === current);

  useEffect(() => {
    if (!open) return undefined;
    const onClick = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (code) => {
    setOpen(false);
    if (code !== current) setLanguage(code);
  };

  return (
    // notranslate: the language names must stay in their own language.
    <div className="lang-switch notranslate" translate="no" ref={ref}>
      <button
        type="button"
        className="lang-switch__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
        onClick={() => setOpen((v) => !v)}
      >
        <Languages size={18} aria-hidden="true" />
        <span>{currentLang.short}</span>
      </button>
      {open && (
        <ul className="lang-switch__menu" role="listbox" aria-label="Language">
          {LANGUAGES.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === current}>
              <button type="button" className="lang-switch__option" lang={l.code} onClick={() => choose(l.code)}>
                <span>{l.label}</span>
                {l.code === current && <Check size={16} aria-hidden="true" />}
              </button>
            </li>
          ))}
          {current !== 'en' && <li className="lang-switch__note">Translated by Google</li>}
        </ul>
      )}
    </div>
  );
}
