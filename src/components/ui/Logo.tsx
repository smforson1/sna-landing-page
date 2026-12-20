export type LogoVariant = "primary" | "stacked" | "symbol" | "wordmark";
export type LogoTone = "default" | "white";

interface LogoAsset {
  src: string;
  width: number;
  height: number;
}

/*
 * Centralized mapping of all brand logo files in public/sna_guides_logos/.
 * Note:
 * - No horizontal white/reversed PNG was supplied; primary+white falls back to
 *   the white stacked logo until a horizontal white asset is added.
 * - No standalone wordmark PNG was supplied; wordmark falls back to the primary
 *   or white stacked logo until a wordmark-only file is provided.
 */
const LOGO_ASSETS: Record<LogoVariant, Record<LogoTone, LogoAsset>> = {
  primary: {
    default: {
      src: "/sna_guides_logos/sna_foundation_logo_horizontal_version.png",
      width: 4800,
      height: 2400,
    },
    // TODO: swap to horizontal white logo if designer supplies one
    white: {
      src: "/sna_guides_logos/sna_foundation_white(inverse).png",
      width: 3000,
      height: 3000,
    },
  },
  stacked: {
    default: {
      src: "/sna_guides_logos/sna_foundation_logo_vertical_version.png",
      width: 3000,
      height: 3000,
    },
    white: {
      src: "/sna_guides_logos/sna_foundation_white(inverse).png",
      width: 3000,
      height: 3000,
    },
  },
  symbol: {
    default: {
      src: "/sna_guides_logos/sna_foundation_favicon.png",
      width: 1500,
      height: 1500,
    },
    white: {
      src: "/sna_guides_logos/sna_foundation_favicon (inverse).png",
      width: 1500,
      height: 1500,
    },
  },
  wordmark: {
    // TODO: swap to standalone wordmark file once supplied
    default: {
      src: "/sna_guides_logos/sna_foundation_logo_horizontal_version.png",
      width: 4800,
      height: 2400,
    },
    white: {
      src: "/sna_guides_logos/sna_foundation_white(inverse).png",
      width: 3000,
      height: 3000,
    },
  },
};

interface LogoProps {
  variant?: LogoVariant;
  tone?: LogoTone;
  eager?: boolean;
  className?: string;
}

export default function Logo({
  variant = "primary",
  tone = "default",
  eager = false,
  className = "",
}: LogoProps) {
  const asset = LOGO_ASSETS[variant][tone];
  const classes = ["brand-logo", className].filter(Boolean).join(" ");

  return (
    <span className={classes}>
      <img
        src={asset.src}
        alt="SNA Guides Foundation"
        width={asset.width}
        height={asset.height}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        className="brand-logo__img"
      />
    </span>
  );
}

