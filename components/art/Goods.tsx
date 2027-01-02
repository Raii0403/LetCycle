import { Ellipse, G, Path, Rect, Svg } from "react-native-svg";

// Contoh barang daur ulang. Setiap gambar berukuran 180 x 180 satuan.

// Keranjang anyaman untuk ajakan "Buka toko" di Marketplace.
export function Basket({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 180 180">
      <Ellipse cx={90} cy={172} rx={62} ry={7} opacity={0.12} />
      <Path d="M44 92C44 6 136 6 136 92" fill="none" stroke="#2F6A38" strokeWidth={10} />
      <Path d="M26 88H154L140 172H40Z" fill="#CFE6E4" />
      <Path d="M30 110H150M33 130H147M37 150H143" stroke="#3A7D44" strokeWidth={9} />
      <Path d="M58 88L64 172M90 88V172M122 88L116 172" stroke="#F5F7F2" strokeWidth={8} />
      <Rect x={20} y={80} width={140} height={16} rx={8} fill="#2F6A38" />
    </Svg>
  );
}

// Bangku palet dan lampu botol: hanya bentuknya, digambar di dalam jendela kios.
export function Bench() {
  return (
    <G>
      <Path d="M48 62L34 172H48L64 66ZM132 62L146 172H132L116 66Z" fill="#8A5A2E" />
      <Path d="M78 62L74 166H86L88 62ZM98 62L100 166H112L106 62Z" fill="#6F4522" />
      <Path d="M44 118H136V129H43Z" fill="#A56E3B" />
      <Rect x={26} y={40} width={128} height={28} rx={9} fill="#C48A4F" />
      <Path d="M36 49H102M84 58H142" stroke="#A56E3B" strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

export function Lamp() {
  return (
    <G>
      <Path d="M58 22H122L142 76H38Z" fill="#FFD66B" />
      <Path d="M74 22H86L78 76H58Z" fill="#FFE7A3" />
      <Rect x={82} y={76} width={16} height={16} fill="#6F4522" />
      <Path
        d="M80 92H100V106C100 114 116 120 116 136V164C116 170 112 173 107 173H73C68 173 64 170 64 164V136C64 120 80 114 80 106Z"
        fill="#3A7D44"
      />
      <Path d="M76 138V158" stroke="#8FC29A" strokeWidth={6} strokeLinecap="round" />
    </G>
  );
}
