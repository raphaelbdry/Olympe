"use client";

import { useEffect } from "react";

/** Puts the variant class on <body> so portalled content is themed too. */
export function BodyClass({ className }: { className: string }) {
  useEffect(() => {
    const classes = className.split(" ").filter(Boolean);
    document.body.classList.add(...classes);
    return () => document.body.classList.remove(...classes);
  }, [className]);
  return null;
}
