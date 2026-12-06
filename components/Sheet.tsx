import type { ElementType, ReactNode } from "react";

type Tone = "chalk" | "red" | "indigo" | "ink" | "wheat" | "board";
type Tear = "b" | "t" | "tb" | "l" | "r" | "lr" | "none";
type Rim = "rim" | "rim-x" | "rim-flat" | "none";

type Props = {
  tone?: Tone;
  tear?: Tear;
  rim?: Rim;
  /** Tear profile 1–3. Defaults to one derived from the sheet's classes. */
  variant?: 1 | 2 | 3;
  as?: ElementType;
  className?: string;
  innerClassName?: string;
  children?: ReactNode;
  "aria-hidden"?: boolean;
};

/**
 * A pasted poster sheet. The outer element carries the exposed paper
 * fibre and the lift (a drop-shadow follows the torn mask); the inner
 * element is the inked, grained, torn paper itself.
 */
export function Sheet({
  tone = "chalk",
  tear = "tb",
  rim = "rim",
  variant,
  as: Tag = "div",
  className = "",
  innerClassName = "",
  children,
  ...rest
}: Props) {
  const rimClass = rim === "none" ? "" : rim;
  const tearClass = tear === "none" ? "" : `tear-${tear}`;
  const v = variant ?? pickVariant(`${tone}${className}${innerClassName}`);
  const variantClass = v === 1 ? "" : `tv-${v}`;
  return (
    <Tag className={`${rimClass} ${variantClass} ${className}`.trim()} {...rest}>
      <div className={`sheet tone-${tone} ${tearClass} ${innerClassName}`.trim()}>
        {children}
      </div>
    </Tag>
  );
}

function pickVariant(seed: string): 1 | 2 | 3 {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return ((Math.abs(h) % 3) + 1) as 1 | 2 | 3;
}
