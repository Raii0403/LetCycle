const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const twoDigits = (n: number) => String(n).padStart(2, "0");

// Angka 1234567 -> "1.234.567"
export function formatNumber(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// 85000 -> "Rp85.000"
export function formatRupiah(n: number): string {
  return `Rp${formatNumber(n)}`;
}

// Isian harga: "Rp45.000" atau "45000" -> 45000. Kosong -> 0.
export function parseRupiah(text: string): number {
  return Number(text.replace(/\D/g, ""));
}

// Berat dengan koma desimal: 1.5 -> "1,5"
export function formatDecimal(n: number): string {
  return String(Math.round(n * 100) / 100).replace(".", ",");
}

export function formatKg(n: number): string {
  return `${formatDecimal(n)} kg`;
}

// Mengubah teks angka ("1,5" atau "1.5") menjadi number.
export function parseDecimal(text: string): number {
  return Number(text.trim().replace(",", "."));
}

// "2027-01-02T00:20:00Z" -> "2 Januari" (ditambah tahun jika bukan tahun ini)
export function formatDate(iso: string): string {
  const date = new Date(iso);
  const text = `${date.getDate()} ${MONTHS[date.getMonth()]}`;
  return date.getFullYear() === new Date().getFullYear() ? text : `${text} ${date.getFullYear()}`;
}

// "2 Januari, 07.20"
export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return `${formatDate(iso)}, ${formatClock(date.getHours(), date.getMinutes())}`;
}

// 16, 5 -> "16.05"
export function formatClock(hour: number, minute: number): string {
  return `${twoDigits(hour)}.${twoDigits(minute)}`;
}

// Tanggal tanpa jam dari database. Ditambah T00:00 agar dibaca sebagai waktu HP, bukan UTC.
// "2027-01-03" -> "Minggu, 3 Januari"
export function formatPickupDate(day: string): string {
  const date = new Date(`${day}T00:00`);
  return `${DAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

// Pilihan tanggal ambil di Checkout: tiga hari ke depan.
export function getPickupDays() {
  const days: { value: string; dayName: string; label: string }[] = [];
  for (let i = 1; i <= 3; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    days.push({
      value: `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`,
      dayName: DAYS[date.getDay()],
      label: `${date.getDate()} ${MONTHS[date.getMonth()].slice(0, 3)}`,
    });
  }
  return days;
}

// Sapaan di Beranda sesuai jam HP.
export function getGreeting(hour: number): string {
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

// "Iqbal Habibi" -> "IH", "Iqbal" -> "IQ"
export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  const text = words.length > 1 ? words[0].charAt(0) + words[1].charAt(0) : words[0].slice(0, 2);
  return text.toUpperCase();
}
