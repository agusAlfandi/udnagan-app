"use client";

import { useInvitation } from "./InvitationProvider";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Cadangan untuk browser lama / browser bawaan aplikasi chat
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.select();
    const copied = document.execCommand("copy");
    textArea.remove();
    return copied;
  }
}

export default function CopyButton({ number }: { number: string }) {
  const { showToast } = useInvitation();

  async function handleClick() {
    // Hapus spasi agar nomor bersih saat ditempel di m-banking
    if (await copyText(number.replace(/\s+/g, ""))) {
      showToast("Berhasil disalin!");
    } else {
      showToast("Gagal menyalin nomor.", "error");
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gold/90 hover:bg-gold text-sage-dark text-xs font-semibold transition-all active:scale-95 cursor-pointer"
    >
      <i className="fa-regular fa-copy" />
      Salin Nomor Rekening
    </button>
  );
}
