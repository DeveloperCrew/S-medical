import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ArrowRight } from "lucide-react";
import {
  categories,
  hindiCategory,
  openingStatus,
  shop,
  type Product,
} from "../_data/shop";

type Site = {
  hindi: boolean;
  isCatalogue: boolean;
  inspect: (product: Product) => void;
};

export const SiteContext = createContext<Site | null>(null);
export function useSite() {
  const site = useContext(SiteContext)!;
  const t = (en: string, hi: string) => (site.hindi ? hi : en);
  function category(slug: string) {
    const name = categories.find((c) => c.slug === slug)?.name || "";
    return t(name, hindiCategory(name));
  }

  const home = site.isCatalogue ? (site.hindi ? "/?lang=hi" : "/") : "";
  function productsUrl(slug = "") {
    const params = new URLSearchParams();
    if (site.hindi) params.set("lang", "hi");
    if (slug) params.set("cat", slug);
    return "/products" + (params.size ? "?" + params : "");
  }
  return { ...site, t, category, home, productsUrl };
}

export function Arrow() {
  return (
    <span className="arrow">
      <ArrowRight size={20} />
    </span>
  );
}

export function Action({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a className="action" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Arrow />
    </a>
  );
}

export function Brand() {
  const { home } = useSite();
  return (
    <a href={home || "#top"} className="brand">
      <img src="/images/mark.svg" width="27" height="27" alt="" />
      <span lang="en">{shop.name}</span>
    </a>
  );
}

export function Heading({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{label}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function Photo({ name }: { name: string }) {
  return (
    <img
      src={"/images/" + name + ".webp"}
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}

export function Status() {
  const { t } = useSite();
  const [status, setStatus] = useState(["Shop hours", "दुकान का समय"]);
  useEffect(() => {
    const refresh = () => setStatus(openingStatus(new Date()));
    refresh();
    const timer = setInterval(refresh, 30000);
    return () => clearInterval(timer);
  }, []);
  return <>{t(status[0], status[1])}</>;
}
