import { ManageRow } from "@/components/admin/ManageRow";
import { MaterialBox } from "@/components/art/MaterialArt";
import { FormModal, type FormField, type FormValues } from "@/components/FormModal";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useHomeData } from "@/context/HomeDataContext";
import { wasteCategoryService } from "@/services/wasteCategoryService";
import type { WasteCategoryRow } from "@/types/home";
import { formatRupiah } from "@/utils/format";
import { useState } from "react";

const fields: FormField[] = [
  { key: "name", label: "Nama kategori", required: true, placeholder: "Contoh: Kardus" },
  { key: "price", label: "Harga per kg (Rp)", kind: "number", required: true, placeholder: "1500" },
];

// Kelola kategori sampah dan harganya (CRUD).
export function CategoriesPanel() {
  const { categories, reload } = useHomeData();
  // null = form tertutup, row null = tambah baru
  const [form, setForm] = useState<{ row: WasteCategoryRow | null } | null>(null);

  async function save(values: FormValues) {
    const input = { name: values.name.trim(), price_per_kg: Number(values.price) };
    if (form?.row) await wasteCategoryService.update(form.row.id, input);
    else await wasteCategoryService.create(input);
    await reload();
  }

  return (
    <>
      <Button kind="accent" icon="plus" label="Tambah kategori" onPress={() => setForm({ row: null })} />
      {categories.length === 0 ? <EmptyState title="Belum ada kategori" /> : null}
      {categories.map((category) => (
        <ManageRow
          key={category.id}
          title={category.name}
          lines={[`${formatRupiah(category.price_per_kg)}/kg`]}
          left={<MaterialBox name={category.name} size={56} />}
          onEdit={() => setForm({ row: category })}
          onRemove={() => wasteCategoryService.remove(category.id)}
        />
      ))}

      {form ? (
        <FormModal
          title={form.row ? "Ubah kategori" : "Tambah kategori"}
          fields={fields}
          initialValues={
            form.row ? { name: form.row.name, price: String(form.row.price_per_kg) } : undefined
          }
          onClose={() => setForm(null)}
          onSubmit={save}
        />
      ) : null}
    </>
  );
}
