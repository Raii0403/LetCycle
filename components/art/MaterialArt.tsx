import { Bottle } from "@/components/art/Bottle";
import { colors } from "@/constants/colors";
import { StyleSheet, View } from "react-native";
import Svg, { Ellipse, G, Line, Path, Rect } from "react-native-svg";

type Material = "pet" | "hdpe" | "kertas" | "logam" | "kaca" | "umum";

const backgrounds: Record<Material, string> = {
  pet: "#D6E9E7",
  hdpe: "#DEEBC5",
  kertas: "#F3E6CA",
  logam: "#E1E6EA",
  kaca: "#D4E8D5",
  umum: colors.soft,
};

// Mencocokkan nama kategori dari database dengan gambarnya. Kategori baru memakai gambar umum.
function getMaterial(categoryName: string): Material {
  const name = categoryName.toLowerCase();
  if (name.includes("hdpe")) return "hdpe";
  if (name.includes("pet")) return "pet";
  if (name.includes("kertas") || name.includes("kardus")) return "kertas";
  if (name.includes("logam") || name.includes("kaleng")) return "logam";
  if (name.includes("kaca")) return "kaca";
  return "umum";
}

// Jumlah botol hanya ditanyakan untuk Plastik PET.
export const isPet = (categoryName: string) => getMaterial(categoryName) === "pet";
export const materialColor = (categoryName: string) => backgrounds[getMaterial(categoryName)];

// Gambar bahan setoran berukuran 40 x 56 satuan.
export function MaterialArt({ name, size = 56 }: { name: string; size?: number }) {
  return (
    <Svg width={(size * 40) / 56} height={size} viewBox="0 0 40 56">
      {shapes[getMaterial(name)]}
    </Svg>
  );
}

// Gambar bahan di dalam kotak berwarna.
export function MaterialBox({ name, size = 72 }: { name: string; size?: number }) {
  return (
    <View style={[styles.box, { width: size, height: size, backgroundColor: materialColor(name) }]}>
      <MaterialArt name={name} size={size * 0.68} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 20, alignItems: "center", justifyContent: "center" },
});

const shapes = {
  pet: (
    <G transform="translate(20 2)">
      <Bottle color="#8EC5C2" />
    </G>
  ),
  hdpe: (
    <>
      <Rect x={8.7} y={2} width={11.7} height={6.3} rx={1.8} fill={colors.teal} />
      <Path
        d="M10 9H19.3L22.7 14.7H32Q36 14.7 36 18.7V49Q36 53 32 53H8Q4 53 4 49V22.5C4 18.5 9.6 16 10 9Z"
        fill={colors.accent}
      />
      <Rect x={25} y={21.7} width={5.3} height={14} fill={backgrounds.hdpe} />
    </>
  ),
  kertas: (
    <>
      <Rect x={1} y={6.7} width={32.7} height={45.3} rx={2.4} fill="#CFA968" />
      <Rect x={6.3} y={2} width={32.7} height={45.3} rx={2.4} fill="#FFFFFF" />
      <Path
        d="M12 12.3H33M12 20.4H33M12 28.6H25"
        stroke="#CFA968"
        strokeWidth={2.8}
        strokeLinecap="round"
      />
    </>
  ),
  logam: (
    <>
      <Path d="M6 6H34V49.5Q34 51 20 51T6 49.5Z" fill="#A9B5BC" />
      <Rect x={6} y={18.7} width={28} height={16.3} fill="#B54646" />
      <Ellipse cx={20} cy={6} rx={14} ry={4} fill="#DCE3E7" />
      <Ellipse cx={20} cy={6} rx={7.7} ry={2.2} fill="#87959E" />
    </>
  ),
  kaca: (
    <>
      <Rect x={9.7} y={2} width={20.7} height={7} rx={2} fill="#6F4522" />
      <Path
        d="M10.3 10.3H29.7C29.7 15 35 15.5 35 22V47.5Q35 52.3 30.2 52.3H9.8Q5 52.3 5 47.5V22C5 15.5 10.3 15 10.3 10.3Z"
        fill="#7DB48B"
      />
      <Rect x={9} y={22.3} width={3.4} height={19.7} rx={1.7} fill="#CBE3CD" />
    </>
  ),
  // Karung dengan dua garis: dipakai kategori yang ditambah admin.
  umum: (
    <>
      <Path d="M13 12C4 20 3 32 3 42Q3 52 13 52H27Q37 52 37 42C37 32 36 20 27 12Z" fill={colors.green} />
      <Path d="M12 3Q20 8 28 3L25 11H15Z" fill={colors.darkGreen} />
      <Line x1={13} x2={27} y1={12} y2={12} stroke={colors.accent} strokeWidth={3} strokeLinecap="round" />
      <Line x1={12} x2={28} y1={34} y2={34} stroke={colors.accent} strokeWidth={3} strokeLinecap="round" />
    </>
  ),
} satisfies Record<Material, React.ReactNode>;
