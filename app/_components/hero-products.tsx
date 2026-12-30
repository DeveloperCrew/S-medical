import { useId } from "react";

// Each viewBox selects a product from the supplied 1774 × 887 PNG.
// The four packs share a baseline, with the heights from the reference hero.
const packs = [
  {
    name: "Himalaya Baby Lotion",
    viewBox: "448 12 360 864",
    x: 0,
    width: 105,
    height: 250,
  },
  {
    name: "Bournvita",
    viewBox: "30 14 360 862",
    x: 92,
    width: 126,
    height: 300,
  },
  {
    name: "Dettol Lime Fresh",
    viewBox: "893 20 412 854",
    x: 206,
    width: 133,
    height: 275,
  },
  {
    name: "Listerine Cool Mint",
    viewBox: "1368 76 370 798",
    x: 330,
    width: 100,
    height: 215,
  },
];

export function HeroProducts() {
  const artwork = useId();
  return (
    <svg
      viewBox="0 0 430 300"
      role="img"
      aria-label={packs.map((pack) => pack.name).join(", ")}
    >
      <defs>
        <image
          id={artwork}
          href="/images/hero-products.png"
          width="1774"
          height="887"
        />
      </defs>
      {packs.map(({ name, viewBox, x, width, height }) => (
        <svg
          key={name}
          x={x}
          y={300 - height}
          width={width}
          height={height}
          viewBox={viewBox}
          preserveAspectRatio="xMinYMax meet"
          overflow="hidden"
        >
          <use href={"#" + artwork} />
        </svg>
      ))}
    </svg>
  );
}
