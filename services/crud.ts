import { supabase } from "@/lib/supabase";
import { toFriendlyError } from "@/utils/errors";

// Pabrik service CRUD untuk satu tabel Supabase. Semua query dibatasi RLS,
// dan user_id tidak dikirim saat create karena default-nya auth.uid().
export function createCrudService<Row extends { id: string }, Input extends object>(
  table: string,
  label: string,
) {
  return {
    // Urut dari yang terbaru.
    async getAll(): Promise<Row[]> {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw toFriendlyError(`Gagal memuat ${label}`, error);
      return data as Row[];
    },

    async create(input: Input): Promise<Row> {
      const { data, error } = await supabase.from(table).insert(input).select().single();
      if (error) throw toFriendlyError(`Gagal menambah ${label}`, error);
      return data as Row;
    },

    async update(id: string, changes: Partial<Input>): Promise<Row> {
      const { data, error } = await supabase
        .from(table)
        .update(changes as never)
        .eq("id", id)
        .select()
        .single();
      if (error) throw toFriendlyError(`Gagal mengubah ${label}`, error);
      return data as Row;
    },

    // select().single() memastikan barisnya benar-benar terhapus, bukan diam-diam ditolak RLS.
    async remove(id: string): Promise<void> {
      const { error } = await supabase.from(table).delete().eq("id", id).select("id").single();
      if (error) throw toFriendlyError(`Gagal menghapus ${label}`, error);
    },
  };
}
