import { Bottle } from "@/components/art/Bottle";
import { colors } from "@/constants/colors";
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from "react-native-svg";

// Tempat sampah berisi botol, kertas, dan kaleng. Dipakai di layar Masuk dan Beranda.
export function TrashBin({
  width,
  height,
  viewBox = "0 0 390 270",
  circle,
}: {
  width: number | `${number}%`;
  height: number;
  viewBox?: string; // bagian gambar yang ditampilkan
  circle: { cx: number; cy: number; r: number; color: string }; // lingkaran di belakang
}) {
  return (
    <Svg width={width} height={height} viewBox={viewBox} preserveAspectRatio="xMidYMax meet">
      <Circle cx={circle.cx} cy={circle.cy} r={circle.r} fill={circle.color} />

      <G transform="translate(117 38) rotate(-14) scale(1.885)">
        <Bottle color="#D1E6E4" shine />
      </G>

      {/* Dua lembar kertas */}
      <G transform="translate(176.5 14.5) rotate(6.8)">
        <Rect x={-8.5} y={8.5} width={75.5} height={111} rx={4} fill="#E7D2A8" />
        <Rect width={75.5} height={111} rx={4} fill="#F8ECD4" />
        {[63, 63, 47].map((end, i) => (
          <Line
            key={i}
            x1={11.5}
            x2={end}
            y1={21 + i * 16}
            y2={21 + i * 16}
            stroke="#BA9759"
            strokeWidth={5}
            strokeLinecap="round"
          />
        ))}
      </G>

      {/* Kaleng */}
      <G transform="translate(272.3 76.3) rotate(16)">
        <Rect x={-28.5} y={0} width={57} height={100} fill="#DEE3E7" />
        <Rect x={-28.5} y={25} width={57} height={36} fill={colors.green} />
        <Ellipse rx={29} ry={9} fill="#F2F5F6" />
        <Ellipse rx={17} ry={4.8} fill="#B7C2C7" />
      </G>

      {/* Badan dan bibir tempat sampah */}
      <Path d="M95.7 160H288.7L273.5 330H113Z" fill={colors.darkGreen} />
      {[
        [138, 146],
        [180, 183],
        [224, 221],
        [264, 257],
      ].map(([top, bottom]) => (
        <Line
          key={top}
          x1={top}
          y1={186}
          x2={bottom}
          y2={330}
          stroke="#25592F"
          strokeWidth={7}
          strokeLinecap="round"
        />
      ))}
      <Rect x={84} y={138} width={216} height={28} rx={14} fill={colors.green} />
    </Svg>
  );
}
