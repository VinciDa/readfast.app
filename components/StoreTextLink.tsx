"use client";

import { getStoreUrl } from "@/lib/platform";
import { trackStoreClick } from "@/lib/analytics";

export default function StoreTextLink({
  store,
  placement,
  className,
  children,
}: {
  store: "ios" | "android";
  placement: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={getStoreUrl(store, placement)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackStoreClick(placement, store)}
      className={className}
    >
      {children}
    </a>
  );
}
