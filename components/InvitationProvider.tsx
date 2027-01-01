"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ToastType = "success" | "error";

type InvitationContextValue = {
  opened: boolean;
  openInvitation: () => void;
  showToast: (message: string, type?: ToastType) => void;
};

const InvitationContext = createContext<InvitationContextValue | null>(null);

export function useInvitation() {
  const value = useContext(InvitationContext);
  if (!value) {
    throw new Error("useInvitation harus dipakai di dalam InvitationProvider");
  }
  return value;
}

/** Menyimpan status "undangan sudah dibuka" dan menampilkan notifikasi toast. */
export default function InvitationProvider({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const [toast, setToast] = useState({
    message: "",
    type: "success" as ToastType,
    visible: false,
  });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openInvitation = useCallback(() => setOpened(true), []);

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    clearTimeout(timer.current);
    setToast({ message, type, visible: true });
    timer.current = setTimeout(
      () => setToast((current) => ({ ...current, visible: false })),
      2500,
    );
  }, []);

  return (
    <InvitationContext value={{ opened, openInvitation, showToast }}>
      {children}
      <div
        role="status"
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-[60] w-max max-w-[92vw] bg-sage-dark text-ivory border border-gold/50 px-5 py-2.5 rounded-full shadow-xl flex items-center gap-2 text-xs sm:text-sm font-medium pointer-events-none transition duration-300 ${
          toast.visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        <i
          className={`fa-solid ${toast.type === "success" ? "fa-circle-check" : "fa-circle-exclamation"} text-gold-light`}
        />
        <span>{toast.message}</span>
      </div>
    </InvitationContext>
  );
}
