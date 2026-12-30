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
import { shortcuts, whatsapp } from "../_data/shop";
import { Action, Brand, useSite } from "./shared";
import { HeroProducts } from "./hero-products";

export function Header() {
  const { t, hindi, productsUrl, category, home, isCatalogue } = useSite();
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
            {t("Ask on WhatsApp", "WhatsApp पर पूछें")} <ArrowRight size={18} />
          </a>
          <div className="dropdown">
            <div className="nav-treatment">
              <a
                href={productsUrl()}
                aria-current={isCatalogue ? "page" : undefined}
                onClick={close}
              >
                {t("Products", "उत्पाद")}
              </a>
              <button
                aria-label={t("Product categories", "उत्पाद श्रेणियाँ")}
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
            {t("About us", "हमारे बारे में")}
          </a>
          <a href={home + "#steps"} onClick={close}>
            {t("How it works", "कैसे खरीदें")}
          </a>
          <a href={home + "#visit"} onClick={close}>
            {t("Visit us", "संपर्क")}
          </a>
          <a className="mobile-only" href={home + "#faq"} onClick={close}>
            {t("Questions", "सवाल")}
          </a>
          <a className="mobile-only" href={home + "#licence"} onClick={close}>
            {t("Licences", "लाइसेंस")}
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
            <summary aria-label={t("Language", "भाषा")}>
              <Languages size={18} />
              {t("English", "हिन्दी")} <ChevronDown size={12} />
            </summary>
            <div className="language-options">
              <a
                href={languageLink("en")}
                lang="en"
                aria-current={!hindi || undefined}
              >
                English {!hindi && <Check size={16} />}
              </a>
              <a
                href={languageLink("hi")}
                lang="hi"
                aria-current={hindi || undefined}
              >
                हिन्दी {hindi && <Check size={16} />}
              </a>
            </div>
          </details>
          <Action href={whatsapp()}>WhatsApp</Action>
          <button
            className="hamburger"
            aria-expanded={menu}
            aria-controls="navigation"
            aria-label={t("Menu", "मेन्यू")}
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

export function Hero() {
  const { t, productsUrl } = useSite();
  return (
    <section className="hero">
      <div className="wrap hero-layout">
        <div className="hero-content">
          <h1>
            {t("See what your local", "अपनी फ़ार्मेसी के")}
            <br />
            {t("pharmacy stocks", "उत्पाद देखें")}
          </h1>
          <p>
            {t(
              "Look up medicines, baby care and everyday essentials before you visit.",
              "आने से पहले दवाओं, शिशु देखभाल और रोज़मर्रा के सामान की कीमतें देखें।",
            )}
          </p>
          <div className="hero-actions">
            <a className="view-products" href={productsUrl()}>
              {t("View products", "उत्पाद देखें")}
            </a>
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer">
              {t("Ask on WhatsApp", "WhatsApp पर पूछें")}
            </a>
          </div>
        </div>
        <div className="hero-products">
          <HeroProducts />
        </div>
      </div>
    </section>
  );
}
