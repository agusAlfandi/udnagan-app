"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInvitation } from "./InvitationProvider";

/** Memunculkan isinya saat masuk layar, setelah undangan dibuka. */
export default function FadeUp({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { opened } = useInvitation();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!opened || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [opened]);

  return (
    <div ref={ref} className={`fade-up ${visible ? "visible" : ""} ${className}`}>
      {children}
    </div>
  );
}
