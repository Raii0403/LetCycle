// Menentukan layar tujuan dari data.screen sebuah notifikasi.

// Hanya rute ini yang boleh dibuka dari notifikasi.
export const ALLOWED_ROUTES = [
  "/",
  "/local",
  "/push",
  "/location",
  "/marketplace",
  "/deposits",
  "/account",
  "/orders",
  "/my-store",
] as const;

export type NotificationRoute = (typeof ALLOWED_ROUTES)[number];

function isAllowed(value: string): value is NotificationRoute {
  return (ALLOWED_ROUTES as readonly string[]).includes(value);
}

// Kosong atau tidak dikenal -> kembali ke Home "/".
export function getNotificationRoute(data: unknown): NotificationRoute {
  if (!data || typeof data !== "object") return "/";
  const screen = (data as { screen?: unknown }).screen;
  if (typeof screen !== "string") return "/";
  const route = screen.trim();
  return isAllowed(route) ? route : "/";
}
