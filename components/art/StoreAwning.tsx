import { Bench, Lamp } from "@/components/art/Goods";
import { colors } from "@/constants/colors";
import Svg, { Circle, G, Path, Rect } from "react-native-svg";

// Kain tenda bergaris dengan ujung bulat.
function Stripes({ count, width, height }: { count: number; width: number; height: number }) {
  const r = width / 2;
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Path
          key={i}
          d={`M${i * width} 0h${width}v${height - r}a${r} ${r} 0 0 1 ${-width} 0Z`}
          fill={i % 2 === 0 ? colors.teal : colors.white}
        />
      ))}
    </>
  );
}

// Tenda selebar layar di halaman toko.
export function StoreAwning({ width }: { width: number }) {
  return (
    <Svg width={width} height={(width * 82) / 390} viewBox="0 0 390 82">
      <Stripes count={10} width={39} height={82} />
    </Svg>
  );
}

// Kios kecil untuk layar Buka Toko.
export function Kiosk({ width }: { width: number }) {
  return (
    <Svg width={width} height={(width * 180) / 223} viewBox="0 0 223 180">
      <Rect x={12.5} y={40} width={197.5} height={140} fill="#F6EAD3" />
      <Path d="M12.5 0H210L222.5 19.8H0Z" fill={colors.darkGreen} />
      <G transform="translate(0 19.6)">
        <Stripes count={8} width={27.8} height={44} />
      </G>

      <Rect x={26.7} y={78.4} width={98} height={58.6} fill="#9CCAC6" />
      <G transform="translate(30 85.5) scale(0.293)">
        <Bench />
      </G>
      <G transform="translate(71 85.5) scale(0.293)">
        <Lamp />
      </G>
      <Rect x={21.3} y={137} width={108.7} height={10.7} fill="#A66E3A" />

      <Rect x={142.4} y={78.4} width={51.6} height={101.6} fill={colors.green} />
      <Circle cx={185} cy={131.7} r={3.5} fill={colors.accent} />
    </Svg>
  );
}
