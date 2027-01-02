// Form berita untuk admin. Dengan parameter id, form yang sama dipakai untuk mengubah berita.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { PhotoField } from "@/components/PhotoField";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader, useGoBack } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useLoad } from "@/hooks/useLoad";
import { useSubmit } from "@/hooks/useSubmit";
import { fetchNewsById, newsService } from "@/services/newsService";
import { getNewsPhotoUrl, uploadPhoto } from "@/services/photoService";
import { commonStyles } from "@/styles/common";
import type { News } from "@/types/news";
import { Redirect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";

export default function NewsFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { user, isAdmin, profileLoading } = useAuth();
  const load = useCallback(() => (id ? fetchNewsById(id) : Promise.resolve(null)), [id]);
  const { data: news, loading, error, retry } = useLoad(load);

  if (!user) return null; // guard di _layout yang membuka layar login
  if (!profileLoading && !isAdmin) return <Redirect href="/" />;

  const title = id ? "Ubah berita" : "Tulis berita";
  if (profileLoading || loading || error) {
    return (
      <Screen>
        <ScreenHeader title={title} fallback="/admin" />
        {error ? (
          <ErrorMessage message={error} onRetry={() => void retry()} />
        ) : (
          <Loading message="Menyiapkan form..." />
        )}
      </Screen>
    );
  }
  return <NewsForm key={id ?? "new"} title={title} userId={user.id} news={news} />;
}

function NewsForm({ title, userId, news }: { title: string; userId: string; news: News | null }) {
  const goBack = useGoBack("/admin");
  const { submitting, error, submit } = useSubmit();

  const [photoUri, setPhotoUri] = useState<string | null>(null); // foto baru yang belum diunggah
  const [headline, setHeadline] = useState(news?.title ?? "");
  const [body, setBody] = useState(news?.body ?? "");
  const savedPhoto = news?.image_path ?? null;

  async function save() {
    if (headline.trim().length < 3) throw new Error("Judul berita minimal 3 huruf.");
    if (!body.trim()) throw new Error("Isi berita wajib diisi.");

    const input = {
      title: headline.trim(),
      body: body.trim(),
      image_path: photoUri ? await uploadPhoto("news-photos", userId, photoUri) : savedPhoto,
    };
    if (news) await newsService.update(news.id, input);
    else await newsService.create(input);
    goBack();
  }

  return (
    <Screen
      footer={
        <Button
          label={news ? "Simpan perubahan" : "Terbitkan berita"}
          loading={submitting}
          style={commonStyles.flex}
          onPress={() => void submit(save)}
        />
      }
    >
      <ScreenHeader title={title} fallback="/admin" />
      <PhotoField
        uri={photoUri ?? (savedPhoto ? getNewsPhotoUrl(savedPhoto) : null)}
        title="Tambah foto"
        subtitle="Boleh kosong"
        onChange={setPhotoUri}
      />
      <Input
        label="Judul"
        value={headline}
        onChangeText={setHeadline}
        maxLength={100}
        placeholder="Contoh: Jadwal setor minggu ini"
      />
      <Input
        multiline
        label="Isi berita"
        value={body}
        onChangeText={setBody}
        maxLength={5000}
        placeholder="Tulis beritanya di sini"
      />
      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}
      <AppText color={colors.muted}>Berita langsung tampil di Beranda semua pengguna.</AppText>
    </Screen>
  );
}
