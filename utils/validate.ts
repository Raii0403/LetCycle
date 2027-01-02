// Nomor HP: 9-15 angka, boleh diawali + dan diberi spasi atau strip. Melempar Error jika salah.
export function checkPhone(text: string): void {
  const digits = text.replace(/[\s-]/g, "");
  if (!/^\+?\d{9,15}$/.test(digits)) {
    throw new Error("Nomor HP tidak benar. Contoh: 0812 3456 7890.");
  }
}
