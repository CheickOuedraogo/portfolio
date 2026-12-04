"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";

/** A screenshot that tilts towards the pointer. Static under reduced motion. */
export function Tilt({ href, src, alt, width, height }: { href: string; src: string; alt: string; width: number; height: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent) => {
    if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
    ref.current.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 10}deg`);
  };
  const leave = () => {
    ref.current?.style.removeProperty("--ry");
    ref.current?.style.removeProperty("--rx");
  };
  return (
    <Link ref={ref} href={href} className="tilt" onPointerMove={move} onPointerLeave={leave} tabIndex={-1} aria-hidden="true">
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 900px) 92vw, 680px" />
    </Link>
  );
}
