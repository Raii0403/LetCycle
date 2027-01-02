import { getMessage } from "@/utils/errors";
import { useRef, useState } from "react";

// Menjalankan satu aksi kirim. Ketukan kedua diabaikan selama yang pertama belum selesai.
export function useSubmit() {
  const running = useRef(false); // ref berubah seketika, state baru berubah setelah render
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submit(action: () => Promise<void>) {
    if (running.current) return;
    running.current = true;
    setSubmitting(true);
    setError("");
    try {
      await action();
    } catch (e) {
      setError(getMessage(e));
    } finally {
      running.current = false;
      setSubmitting(false);
    }
  }

  return { submitting, error, setError, submit };
}
