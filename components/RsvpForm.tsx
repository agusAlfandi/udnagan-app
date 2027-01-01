"use client";

import { Suspense, useState, type FormEvent } from "react";
import {
  ATTENDANCE_OPTIONS,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  type Wish,
} from "@/lib/wishes";
import { useGuestName } from "@/lib/useGuestName";
import { useInvitation } from "./InvitationProvider";

const labelClass =
  "block text-xs font-semibold uppercase tracking-wider text-sage mb-1.5";
const fieldClass =
  "w-full px-4 py-3 rounded-xl border border-sage/20 bg-ivory/60 text-sm text-sage-dark placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-gold/50 focus:border-gold transition";

function NameInput({ defaultValue }: { defaultValue?: string }) {
  return (
    <input
      type="text"
      id="input-nama"
      name="name"
      required
      maxLength={MAX_NAME_LENGTH}
      defaultValue={defaultValue}
      placeholder="Masukkan nama Anda"
      className={fieldClass}
    />
  );
}

function GuestNameInput() {
  return <NameInput defaultValue={useGuestName()} />;
}

export default function RsvpForm({ onSent }: { onSent: (wish: Wish) => void }) {
  const { showToast } = useInvitation();
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSending(true);
    try {
      const response = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          attendance: data.get("attendance"),
          message,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      onSent(await response.json());
      setMessage("");
      showToast("Terima kasih atas ucapan & doa Anda!");
    } catch {
      // Isi form dibiarkan supaya tamu bisa mencoba lagi
      showToast("Ucapan gagal terkirim. Silakan coba lagi.", "error");
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-6 sm:p-8 border border-gold/30 shadow-lg shadow-sage/5 space-y-4"
    >
      <div>
        <label htmlFor="input-nama" className={labelClass}>
          Nama Lengkap
        </label>
        <Suspense fallback={<NameInput />}>
          <GuestNameInput />
        </Suspense>
      </div>

      <div>
        <label htmlFor="input-kehadiran" className={labelClass}>
          Konfirmasi Kehadiran
        </label>
        <select
          id="input-kehadiran"
          name="attendance"
          required
          className={fieldClass}
        >
          {ATTENDANCE_OPTIONS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="input-pesan" className={labelClass}>
          Ucapan &amp; Doa
        </label>
        <textarea
          id="input-pesan"
          rows={3}
          required
          maxLength={MAX_MESSAGE_LENGTH}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
          className={`${fieldClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="w-full py-3.5 px-6 rounded-xl bg-sage hover:bg-sage-dark text-ivory text-sm font-semibold transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
      >
        <i className="fa-regular fa-paper-plane text-gold-light" />
        {sending ? "Mengirim..." : "Kirim Ucapan"}
      </button>
    </form>
  );
}
