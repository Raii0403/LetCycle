import { ManageRow } from "@/components/admin/ManageRow";
import { FormModal, type FormField, type FormValues } from "@/components/FormModal";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { colors } from "@/constants/colors";
import { useHomeData } from "@/context/HomeDataContext";
import { collectionPointService } from "@/services/collectionPointService";
import type { CollectionPointRow } from "@/types/home";
import { parseDecimal } from "@/utils/format";
import { useState } from "react";

const fields: FormField[] = [
  { key: "name", label: "Nama tempat", required: true, placeholder: "Contoh: Bank Sampah Melati" },
  { key: "address", label: "Alamat", required: true, placeholder: "Contoh: Kecamatan, Kota" },
  { key: "phone", label: "Telepon (boleh kosong)", kind: "phone" },
  { key: "latitude", label: "Latitude", kind: "coordinate", required: true, placeholder: "-7.9425" },
  { key: "longitude", label: "Longitude", kind: "coordinate", required: true, placeholder: "112.6205" },
];

function validatePlace(values: FormValues): string | null {
  if (Math.abs(parseDecimal(values.latitude)) > 90) return "Latitude harus antara -90 dan 90.";
  if (Math.abs(parseDecimal(values.longitude)) > 180) return "Longitude harus antara -180 dan 180.";
  return null;
}

// Kelola tempat setor (CRUD). Hasilnya tampil di tab Lokasi dan form setoran.
export function PlacesPanel() {
  const { points, reload } = useHomeData();
  const [form, setForm] = useState<{ row: CollectionPointRow | null } | null>(null);

  async function save(values: FormValues) {
    const input = {
      name: values.name.trim(),
      address: values.address.trim(),
      phone: values.phone?.trim() || null,
      latitude: parseDecimal(values.latitude),
      longitude: parseDecimal(values.longitude),
    };
    if (form?.row) await collectionPointService.update(form.row.id, input);
    else await collectionPointService.create(input);
    await reload();
  }

  return (
    <>
      <Button kind="accent" icon="plus" label="Tambah tempat" onPress={() => setForm({ row: null })} />
      <AppText variant="small" color={colors.muted}>
        Latitude dan longitude bisa disalin dari Google Maps: tekan lama lokasinya, lalu salin dua angkanya.
      </AppText>
      {points.length === 0 ? <EmptyState icon="map-pin" title="Belum ada tempat setor" /> : null}
      {points.map((point) => (
        <ManageRow
          key={point.id}
          title={point.name}
          lines={point.phone ? [point.address, point.phone] : [point.address]}
          onEdit={() => setForm({ row: point })}
          onRemove={() => collectionPointService.remove(point.id)}
        />
      ))}

      {form ? (
        <FormModal
          title={form.row ? "Ubah tempat" : "Tambah tempat"}
          fields={fields}
          validate={validatePlace}
          initialValues={
            form.row
              ? {
                  name: form.row.name,
                  address: form.row.address,
                  phone: form.row.phone ?? "",
                  latitude: String(form.row.latitude),
                  longitude: String(form.row.longitude),
                }
              : undefined
          }
          onClose={() => setForm(null)}
          onSubmit={save}
        />
      ) : null}
    </>
  );
}
