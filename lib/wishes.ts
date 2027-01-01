export const ATTENDANCE_OPTIONS = ["Hadir", "Tidak Hadir", "Masih Ragu"] as const;
export type Attendance = (typeof ATTENDANCE_OPTIONS)[number];

export const MAX_NAME_LENGTH = 100;
export const MAX_MESSAGE_LENGTH = 1000;

export type Wish = {
  id: string;
  name: string;
  attendance: Attendance;
  message: string;
  createdAt: string; // ISO 8601
};

export type WishInput = Pick<Wish, "name" | "attendance" | "message">;

/** Memeriksa kiriman dari form; null jika tidak valid. */
export function parseWishInput(body: unknown): WishInput | null {
  if (typeof body !== "object" || body === null) return null;
  const { name, attendance, message } = body as Record<string, unknown>;
  if (typeof name !== "string" || typeof message !== "string") return null;

  const validAttendance = ATTENDANCE_OPTIONS.find((o) => o === attendance);
  const cleanName = name.trim();
  const cleanMessage = message.trim();
  if (
    !validAttendance ||
    !cleanName ||
    !cleanMessage ||
    cleanName.length > MAX_NAME_LENGTH ||
    cleanMessage.length > MAX_MESSAGE_LENGTH
  ) {
    return null;
  }
  return { name: cleanName, attendance: validAttendance, message: cleanMessage };
}
