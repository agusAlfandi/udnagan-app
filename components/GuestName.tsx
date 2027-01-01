"use client";

import { useSearchParams } from "next/navigation";

/** Nama tamu dari URL (?to=Nama+Tamu), atau string kosong jika tidak ada. */
export function useGuestName() {
  return useSearchParams().get("to")?.trim() ?? "";
}

export default function GuestName({ fallback }: { fallback: string }) {
  return useGuestName() || fallback;
}
