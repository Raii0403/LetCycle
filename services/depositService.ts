import { supabase } from "@/lib/supabase";
import { createCrudService } from "@/services/crud";
import type { DepositInput, DepositRow } from "@/types/home";
import { toFriendlyError } from "@/utils/errors";

export const depositService = createCrudService<DepositRow, DepositInput>("deposits", "setoran");

// Poin per kilogram, hanya untuk perkiraan di form. Poin resmi dihitung di database.
export const POINTS_PER_KG = 10;

// Khusus admin: menyelesaikan setoran dengan berat hasil timbangan, atau menolaknya dengan alasan.
export async function verifyDeposit(
  id: string,
  status: "selesai" | "ditolak",
  weightKg: number | null,
  reason: string | null,
): Promise<void> {
  const { error } = await supabase.rpc("verify_deposit", {
    p_deposit_id: id,
    p_status: status,
    p_weight_kg: weightKg,
    p_reason: reason,
  });
  if (error) throw toFriendlyError("Gagal memproses setoran", error);
}
