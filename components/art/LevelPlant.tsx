import { colors } from "@/constants/colors";
import { Circle, Path, Rect, Svg } from "react-native-svg";

const LIGHT = "#6FA843";
const LEAF = "M0 0C4-16 20-20 32-16 30-2 16 6 0 0Z"; // satu daun, pangkalnya di titik (0,0)

// Daun tiap level: tinggi pangkal, arah (derajat), ukuran, dan warna.
const leaves = [
  [[78, -10, 0.7, colors.green], [78, -140, 0.7, colors.accent]],
  [[64, -5, 0.8, colors.green], [56, -150, 0.8, LIGHT], [48, -50, 0.7, colors.green]],
  [
    [70, 0, 0.9, colors.green],
    [62, -155, 0.9, LIGHT],
    [50, -10, 0.9, colors.green],
    [42, -150, 0.9, LIGHT],
    [30, -60, 0.9, colors.green],
  ],
] as const;
const stems = [null, "M35 80V46", "M35 80V28"]; // batang

// Tanaman dalam pot, makin besar sesuai level 0 sampai 3.
export function LevelPlant({ level, height = 76 }: { level: number; height?: number }) {
  const stem = stems[level];
  return (
    <Svg width={(height * 70) / 108} height={height} viewBox="0 0 70 108">
      {level >= 3 ? (
        <>
          <Path d="M35 80V34" stroke="#6F4522" strokeWidth={7} />
          <Circle cx={20} cy={36} r={16} fill={colors.green} />
          <Circle cx={50} cy={36} r={16} fill={colors.darkGreen} />
          <Circle cx={35} cy={20} r={18} fill={LIGHT} />
        </>
      ) : (
        <>
          {stem ? <Path d={stem} stroke={colors.darkGreen} strokeWidth={4} /> : null}
          {leaves[level].map(([y, angle, size, color]) => (
            <Path
              key={`${y} ${angle}`}
              d={LEAF}
              transform={`translate(35 ${y}) rotate(${angle}) scale(${size})`}
              fill={color}
            />
          ))}
        </>
      )}
      <Path d="M8 84H62L57 106H13Z" fill="#C48A4F" />
      <Rect x={4} y={78} width={62} height={10} rx={5} fill="#A56E3B" />
    </Svg>
  );
}
