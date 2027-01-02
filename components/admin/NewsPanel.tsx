import { ManageRow } from "@/components/admin/ManageRow";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useLoad } from "@/hooks/useLoad";
import { fetchNews, newsService } from "@/services/newsService";
import { formatDate } from "@/utils/format";
import { useRouter } from "expo-router";

// Kelola berita (CRUD). Hasilnya tampil di Beranda semua pengguna.
export function NewsPanel() {
  const router = useRouter();
  const news = useLoad(fetchNews); // dimuat ulang setiap kembali dari form

  async function remove(id: string) {
    await newsService.remove(id);
    await news.reload();
  }

  return (
    <>
      <Button kind="accent" icon="plus" label="Tulis berita" onPress={() => router.push("/news-form")} />
      {news.loading ? (
        <Loading message="Memuat berita..." />
      ) : news.error ? (
        <ErrorMessage message={news.error} onRetry={() => void news.retry()} />
      ) : news.data?.length === 0 ? (
        <EmptyState
          icon="file-text"
          title="Belum ada berita"
          message="Berita yang kamu tulis tampil di Beranda semua pengguna."
        />
      ) : null}
      {(news.data ?? []).map((item) => (
        <ManageRow
          key={item.id}
          title={item.title}
          lines={[formatDate(item.created_at)]}
          onEdit={() => router.push({ pathname: "/news-form", params: { id: item.id } })}
          onRemove={() => remove(item.id)}
        />
      ))}
    </>
  );
}
