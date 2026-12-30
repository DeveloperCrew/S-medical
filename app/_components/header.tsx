import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Languages,
  Menu,
  X,
} from "lucide-react";
import { shortcuts } from "../_data/catalogue";
import { languages } from "../_data/languages";
import { Action, Brand } from "./shared";
import { useSite } from "./site-context";

export function Header() {
  const { t, lang, whatsapp, productsUrl, category, home, isCatalogue } =
    useSite();
  const params = useSearchParams();
  function languageLink(language: string) {
    const next = new URLSearchParams(params.toString());
    next.set("lang", language);
    return "?" + next;
  }
  const [menu, setMenu] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const picker = useRef<HTMLDetailsElement>(null);

  function close() {
    setMenu(false);
    setDropdown(false);
    if (picker.current) picker.current.open = false;
  }
  useEffect(() => {
    function outside(event: Event) {
      if (!bar.current?.contains(event.target as Node)) close();
      if (picker.current && !picker.current.contains(event.target as Node))
        picker.current.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className="header" ref={bar}>
      <div className="wrap bar">
        <div onClick={close} className="brand-wrap">
          <Brand />
        </div>
        <nav id="navigation" className={menu ? "visible" : ""}>
          <a
            className="mobile-only menu-book"
            href={whatsapp()}
            rel="noopener noreferrer"
            target="_blank"
            onClick={close}
          >
            {t("Ask on WhatsApp", "WhatsApp पर पूछें", "WhatsApp वर विचारा")}{" "}
            <ArrowRight size={18} />
          </a>
          <div className="dropdown">
            <div className="nav-treatment">
              <a
                href={productsUrl()}
                aria-current={isCatalogue ? "page" : undefined}
                onClick={close}
              >
                {t("Products", "उत्पाद", "उत्पादने")}
              </a>
              <button
                aria-label={t(
                  "Product categories",
                  "उत्पाद श्रेणियाँ",
                  "उत्पादनांचे प्रकार",
                )}
                aria-expanded={dropdown}
                onClick={() => setDropdown(!dropdown)}
              >
                <ChevronDown size={13} />
              </button>
            </div>
            {dropdown && (
              <div className="submenu">
                {shortcuts.map((slug) => (
                  <a key={slug} href={productsUrl(slug)} onClick={close}>
                    {category(slug)}
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href={home + "#about"} onClick={close}>
            {t("About us", "हमारे बारे में", "आमच्याबद्दल")}
          </a>
          <a href={home + "#steps"} onClick={close}>
            {t("How it works", "कैसे खरीदें", "खरेदी कशी करावी")}
          </a>
          <a href={home + "#visit"} onClick={close}>
            {t("Visit us", "संपर्क", "भेट द्या")}
          </a>
          <a className="mobile-only" href={home + "#faq"} onClick={close}>
            {t("Questions", "सवाल", "प्रश्न")}
          </a>
          <a className="mobile-only" href={home + "#licence"} onClick={close}>
            {t("Licences", "लाइसेंस", "परवाने")}
          </a>
        </nav>
        <div className="actions">
          <details
            className="language"
            ref={picker}
            onToggle={(e) => {
              if (e.currentTarget.open) {
                setDropdown(false);
                setMenu(false);
              }
            }}
          >
            <summary aria-label={t("Language", "भाषा", "भाषा")}>
              <Languages size={18} />
              {languages[lang]} <ChevronDown size={12} />
            </summary>
            <div className="language-options">
              {Object.entries(languages).map(([code, label]) => (
                <a
                  key={code}
                  href={languageLink(code)}
                  lang={code}
                  aria-current={lang === code || undefined}
                >
                  {label} {lang === code && <Check size={16} />}
                </a>
              ))}
            </div>
          </details>
          <Action href={whatsapp()}>WhatsApp</Action>
          <button
            className="hamburger"
            aria-expanded={menu}
            aria-controls="navigation"
            aria-label={t("Menu", "मेन्यू", "मेनू")}
            onClick={() => {
              setMenu(!menu);
              setDropdown(false);
            }}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
