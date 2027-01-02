import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Sheet } from "@/components/ui/Sheet";
import { colors } from "@/constants/colors";
import { useSubmit } from "@/hooks/useSubmit";
import { parseDecimal } from "@/utils/format";
import { useState } from "react";
import type { KeyboardTypeOptions } from "react-native";

export interface FormField {
  key: string;
  label: string;
  placeholder?: string;
  kind?: "text" | "number" | "coordinate" | "phone";
  required?: boolean;
}

export type FormValues = Record<string, string>;

const keyboards: Record<NonNullable<FormField["kind"]>, KeyboardTypeOptions> = {
  text: "default",
  number: "number-pad",
  coordinate: "numbers-and-punctuation", // koordinat butuh tanda minus
  phone: "phone-pad",
};

// Form pendek dalam lembar bawah. Dipakai admin (kategori, tempat, alasan tolak) dan penjual.
// onSubmit boleh melempar Error; pesannya ditampilkan di form.
export function FormModal({
  title,
  fields,
  initialValues = {},
  submitLabel = "Simpan",
  validate,
  onClose,
  onSubmit,
}: {
  title: string;
  fields: FormField[];
  initialValues?: FormValues;
  submitLabel?: string;
  validate?: (values: FormValues) => string | null;
  onClose: () => void;
  onSubmit: (values: FormValues) => Promise<void>;
}) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const { submitting, error, submit } = useSubmit();

  // Memeriksa isian satu per satu. Null berarti semua benar.
  function check(): string | null {
    for (const field of fields) {
      const value = (values[field.key] ?? "").trim();
      if (field.required && !value) return `${field.label} wajib diisi.`;
      if (value && field.kind === "coordinate" && !Number.isFinite(parseDecimal(value))) {
        return `${field.label} harus berupa angka.`;
      }
      if (value && field.kind === "number" && !/^\d{1,8}$/.test(value)) {
        return `${field.label} harus berupa angka bulat.`;
      }
    }
    return validate?.(values) ?? null;
  }

  async function save() {
    const problem = check();
    if (problem) throw new Error(problem);
    await onSubmit(values);
    onClose();
  }

  return (
    <Sheet visible title={title} onClose={onClose}>
      {fields.map((field) => (
        <Input
          key={field.key}
          label={field.label}
          value={values[field.key] ?? ""}
          onChangeText={(text) => setValues((current) => ({ ...current, [field.key]: text }))}
          placeholder={field.placeholder}
          keyboardType={keyboards[field.kind ?? "text"]}
          editable={!submitting}
        />
      ))}
      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}
      <Button label={submitLabel} loading={submitting} onPress={() => void submit(save)} />
      <Button kind="outline" label="Batal" disabled={submitting} onPress={onClose} />
    </Sheet>
  );
}
