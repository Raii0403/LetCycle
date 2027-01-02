import { Path, Rect } from "react-native-svg";

// Botol plastik. Dipakai di gambar bahan PET dan di dalam tempat sampah. Titik (0,0) = tengah atas tutup.
export function Bottle({ color, shine = false }: { color: string; shine?: boolean }) {
  return (
    <>
      <Rect x={-5.8} y={0} width={11.6} height={6} rx={2} fill="#3A7D44" />
      <Path
        d="M-4.7 7H4.7V11.5C4.7 15 11.7 16.5 11.7 24V48.3Q11.7 52.3 7.7 52.3H-7.7Q-11.7 52.3 -11.7 48.3V24C-11.7 16.5 -4.7 15 -4.7 11.5Z"
        fill={color}
      />
      <Rect x={-11.7} y={29} width={23.4} height={11.7} fill="#FFFFFF" />
      {shine ? <Rect x={-9.4} y={15.5} width={2.6} height={12} rx={1.3} fill="#FFFFFF" /> : null}
    </>
  );
}
