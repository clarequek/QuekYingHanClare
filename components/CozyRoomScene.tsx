import React, { memo } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';

/**
 * Hand-drawn style bedroom used as the hero backdrop.
 * Everything is drawn in a 1440 × 920 coordinate space so overlays can be
 * positioned against the same numbers (see ROOM in this file).
 */
export const ROOM = {
  width: 1440,
  height: 920,
  // Where the paper note with the intro copy is pinned.
  note: { x: 312, y: 142, width: 566 },
  // Where Clare's polaroid hangs.
  photo: { x: 922, y: 196, width: 176 },
  // Top of the mattress: overlays should stay above this line.
  bedTop: 565,
  // Alcove interior, used for the compact (mobile) crops.
  alcove: { x: 250, y: 150, width: 940 },
};

const ink = '#3A2421';

const day = {
  ceiling: '#F6D8C1',
  ceilingLine: '#E2B497',
  leftWall: '#E9A88F',
  rightWall: '#EC97A2',
  backWall: '#D7846B',
  alcove: '#C9705A',
  alcoveSide: '#B8614D',
  alcoveTop: '#D98A70',
  floor: '#EFCABB',
  rug: '#A8473A',
  rugInner: '#C0604B',
  mattress: '#A9A6D8',
  mattressDot: '#7975B4',
  drawers: '#F0909C',
  drawerFace: '#F5A3AD',
  shelf: '#F4B1BA',
  table: '#E9A88F',
  tableTop: '#F2BCA9',
  glow: 0.18,
};

const night = {
  ceiling: '#4A3A4E',
  ceilingLine: '#3B2E40',
  leftWall: '#5B3F4E',
  rightWall: '#64404F',
  backWall: '#583646',
  alcove: '#4B2D3D',
  alcoveSide: '#3E2534',
  alcoveTop: '#5E3B4B',
  floor: '#5F4552',
  rug: '#5E2B2E',
  rugInner: '#723A3A',
  mattress: '#5E5B8A',
  mattressDot: '#43406B',
  drawers: '#8A4F60',
  drawerFace: '#9A5C6D',
  shelf: '#7A4C5B',
  table: '#6E4A58',
  tableTop: '#82596A',
  glow: 0.55,
};

// Points along the string-light swags (quadratic beziers).
const swags: [number, number, number, number, number, number][] = [
  [170, 118, 320, 215, 470, 172],
  [470, 172, 615, 222, 760, 174],
  [760, 174, 905, 224, 1040, 172],
  [1040, 172, 1170, 214, 1270, 118],
];

const bulbs = swags.flatMap(([x0, y0, cx, cy, x1, y1], swagIndex) =>
  Array.from({ length: 8 }, (_, i) => {
    const t = (i + (swagIndex === 0 ? 1 : 0.5)) / 8.5;
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1;
    return { x, y };
  }),
);

const swagPath = `M ${swags[0][0]} ${swags[0][1]} ${swags
  .map(([, , cx, cy, x1, y1]) => `Q ${cx} ${cy} ${x1} ${y1}`)
  .join(' ')}`;

// Deterministic speckles for the mattress throw.
const speckles = Array.from({ length: 70 }, (_, i) => ({
  x: 285 + ((i * 137) % 880),
  y: 571 + ((i * 53) % 30),
  r: i % 3 === 0 ? 3 : 2.2,
}));

function CozyRoomScene({
  isNight = false,
  viewBox = `0 0 ${ROOM.width} ${ROOM.height}`,
  preserveAspectRatio = 'xMidYMax slice',
  style,
}: {
  isNight?: boolean;
  viewBox?: string;
  preserveAspectRatio?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const c = isNight ? night : day;
  const stroke = { stroke: ink, strokeWidth: 3, strokeLinejoin: 'round' as const };

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      style={style}
      accessible={false}
    >
      {/* Ceiling */}
      <Polygon points="-400,-220 1840,-220 1840,-125 1270,110 170,110 -400,-125" fill={c.ceiling} />
      <Line x1={29} y1={52} x2={1411} y2={52} stroke={c.ceilingLine} strokeWidth={3} />
      <Line x1={102} y1={82} x2={1338} y2={82} stroke={c.ceilingLine} strokeWidth={3} />
      <Polygon points="170,110 1270,110 1250,124 190,124" fill={c.ceilingLine} opacity={0.6} />

      {/* Side walls (extended off-canvas so wide screens never see the edge) */}
      <Polygon points="-400,-125 170,110 170,690 -400,925" fill={c.leftWall} {...stroke} />
      <Polygon points="1840,-125 1270,110 1270,690 1840,925" fill={c.rightWall} {...stroke} />

      {/* Back wall + alcove */}
      <Rect x={170} y={110} width={1100} height={580} fill={c.backWall} />
      <Rect x={250} y={150} width={940} height={540} fill={c.alcove} {...stroke} />
      <Polygon points="250,150 1190,150 1150,182 290,182" fill={c.alcoveTop} {...stroke} />
      <Polygon points="250,150 290,182 290,605 250,605" fill={c.alcoveSide} {...stroke} />
      <Polygon points="1190,150 1150,182 1150,605 1190,605" fill={c.alcoveSide} {...stroke} />
      <Line x1={170} y1={110} x2={170} y2={690} {...stroke} />
      <Line x1={1270} y1={110} x2={1270} y2={690} {...stroke} />

      {/* Floor + rug */}
      <Polygon points="-400,925 170,690 1270,690 1840,925 1840,1100 -400,1100" fill={c.floor} {...stroke} />
      <Polygon points="300,940 400,810 1040,810 1140,940" fill={c.rug} {...stroke} />
      <Polygon points="360,940 438,834 1002,834 1080,940" fill={c.rugInner} />

      {/* Left wall: poster + side table lamp */}
      <G>
        <Polygon points="48,214 140,236 140,356 48,346" fill="#F4E78E" {...stroke} />
        <Rect x={52} y={210} width={12} height={10} fill="#8FC6C7" transform="rotate(14 58 215)" />
        <Rect x={124} y={232} width={12} height={10} fill="#8FC6C7" transform="rotate(14 130 237)" />
        <SvgText
          x={60}
          y={262}
          fill={ink}
          fontSize={19}
          fontFamily="DMSansBold"
          transform="skewY(13) translate(0 -14)"
        >
          <tspan x={60} dy={0}>make it</tspan>
          <tspan x={60} dy={24}>bloom</tspan>
          <tspan x={60} dy={24}>✿ ✿</tspan>
        </SvgText>

        <Polygon points="-60,640 150,602 150,624 -60,668" fill={c.tableTop} {...stroke} />
        <Polygon points="-60,668 150,624 150,700 -60,770" fill={c.table} {...stroke} />
        <Rect x={78} y={556} width={18} height={52} rx={4} fill="#D88A9C" {...stroke} />
        <Path d="M 48 560 L 66 500 L 108 500 L 126 560 Z" fill="#E0A14A" {...stroke} />
        <Ellipse cx={87} cy={560} rx={40} ry={6} fill="#FBE4A1" opacity={isNight ? 0.9 : 0.4} />
      </G>

      {/* Right wall: shelves with plants + framed print */}
      <G>
        <Polygon points="1300,318 1440,270 1440,290 1300,334" fill={c.shelf} {...stroke} />
        <Polygon points="1300,498 1440,468 1440,488 1300,514" fill={c.shelf} {...stroke} />
        {[1318, 1356, 1396].map((x, i) => (
          <G key={x}>
            <Path
              d={`M ${x - 13} ${302 - i * 13} L ${x + 13} ${302 - i * 13} L ${x + 9} ${322 - i * 13} L ${x - 9} ${322 - i * 13} Z`}
              fill="#86C7C4"
              {...stroke}
            />
            <Path
              d={`M ${x} ${302 - i * 13} C ${x - 14} ${282 - i * 13} ${x - 6} ${276 - i * 13} ${x} ${288 - i * 13} C ${x + 4} ${272 - i * 13} ${x + 16} ${280 - i * 13} ${x} ${302 - i * 13}`}
              fill="#6E9B5A"
              stroke={ink}
              strokeWidth={2}
            />
          </G>
        ))}
        <Polygon points="1318,388 1388,372 1388,460 1318,470" fill="#FFF7EA" {...stroke} />
        <Circle cx={1352} cy={418} r={16} fill="#E86F7E" />
        <Path d="M 1340 446 Q 1352 430 1366 444" stroke="#6E9B5A" strokeWidth={4} fill="none" />
        {[0, 1, 2, 3].map((i) => (
          <Rect
            key={i}
            x={1316 + i * 20}
            y={466 - i * 5}
            width={16}
            height={34}
            fill={['#7D79C0', '#F4C35E', '#8FC6C7', '#D94B68'][i]}
            {...stroke}
            strokeWidth={2}
          />
        ))}
      </G>

      {/* Hoodie on a hanger */}
      <G>
        <Path d="M 1124 228 Q 1124 216 1132 216 Q 1140 216 1140 226" fill="none" stroke={ink} strokeWidth={2.5} />
        <Path d="M 1104 246 L 1132 230 L 1160 246" fill="none" stroke={ink} strokeWidth={2.5} />
        <Path
          d="M 1110 250 Q 1132 236 1154 250 L 1166 262 L 1170 318 L 1158 320 L 1156 290 L 1156 336 L 1108 336 L 1108 290 L 1106 320 L 1094 318 L 1098 262 Z"
          fill="#8C2F3B"
          {...stroke}
        />
        <Path d="M 1120 250 Q 1132 270 1144 250" fill="#6E2230" stroke={ink} strokeWidth={2} />
        <Line x1={1128} y1={262} x2={1127} y2={282} stroke="#F5D6C4" strokeWidth={2} />
        <Line x1={1137} y1={262} x2={1138} y2={282} stroke="#F5D6C4" strokeWidth={2} />
      </G>

      {/* String lights */}
      {bulbs.map((b, i) => (
        <Circle key={`g${i}`} cx={b.x} cy={b.y + 8} r={16} fill="#FFE59A" opacity={c.glow} />
      ))}
      <Path d={swagPath} fill="none" stroke={ink} strokeWidth={2.5} />
      {bulbs.map((b, i) => (
        <G key={i}>
          <Rect x={b.x - 3} y={b.y - 2} width={6} height={6} fill="#5C4A3A" />
          <Ellipse cx={b.x} cy={b.y + 9} rx={5} ry={7} fill={isNight ? '#FFF3B8' : '#FCEBA4'} stroke={ink} strokeWidth={1.8} />
        </G>
      ))}

      {/* Day bed */}
      <G>
        <Rect x={292} y={468} width={92} height={104} rx={20} fill="#F3EEF4" {...stroke} transform="rotate(-11 338 520)" />
        <Path d="M 312 492 l 12 6 m 6 14 l 14 -4 m -26 22 l 10 8 m 18 -10 l 12 4" stroke="#B9A7C9" strokeWidth={2} />
        <Rect x={326} y={452} width={102} height={114} rx={22} fill="#5FB4B0" {...stroke} transform="rotate(-6 377 509)" />
        <Rect x={392} y={490} width={112} height={82} rx={18} fill="#F28E86" {...stroke} transform="rotate(5 448 531)" />
        <Path
          d="M 408 510 q 8 -8 16 0 t 16 0 t 16 0 t 16 0 M 410 530 q 8 -8 16 0 t 16 0 t 16 0 t 16 0 M 412 550 q 8 -8 16 0 t 16 0 t 16 0 t 16 0"
          stroke="#B54D52"
          strokeWidth={2}
          fill="none"
          transform="rotate(5 448 531)"
        />

        <Rect x={958} y={478} width={126} height={96} rx={22} fill="#C26C9E" {...stroke} transform="rotate(7 1021 526)" />
        {[
          [986, 506],
          [1030, 498],
          [1004, 540],
          [1054, 536],
        ].map(([x, y]) => (
          <Path
            key={`${x}-${y}`}
            d={`M ${x} ${y} q 12 -14 24 0 q -12 14 -24 0 Z`}
            fill="#5E7D53"
            transform={`rotate(-20 ${x + 12} ${y})`}
          />
        ))}
        <Rect x={1062} y={462} width={84} height={112} rx={22} fill="#8E3A4C" {...stroke} transform="rotate(13 1104 518)" />

        <Rect x={266} y={562} width={908} height={46} rx={18} fill={c.mattress} {...stroke} />
        {speckles.map((s, i) => (
          <Circle key={i} cx={s.x} cy={s.y} r={s.r} fill={c.mattressDot} />
        ))}

        <Rect x={272} y={604} width={896} height={86} fill={c.drawers} {...stroke} />
        <Rect x={292} y={614} width={176} height={28} rx={4} fill={c.drawerFace} {...stroke} strokeWidth={2.5} />
        <Rect x={292} y={650} width={176} height={30} rx={4} fill={c.drawerFace} {...stroke} strokeWidth={2.5} />
        <Rect x={488} y={614} width={232} height={66} rx={4} fill={c.drawerFace} {...stroke} strokeWidth={2.5} />
        <Rect x={720} y={614} width={232} height={66} rx={4} fill={c.drawerFace} {...stroke} strokeWidth={2.5} />
        <Rect x={972} y={614} width={176} height={28} rx={4} fill={c.drawerFace} {...stroke} strokeWidth={2.5} />
        <Rect x={972} y={650} width={176} height={30} rx={4} fill={c.drawerFace} {...stroke} strokeWidth={2.5} />
        {[
          [380, 628],
          [380, 665],
          [700, 630],
          [740, 630],
          [1060, 628],
          [1060, 665],
        ].map(([x, y]) => (
          <Ellipse key={`${x}-${y}`} cx={x} cy={y} rx={6} ry={3.5} fill="none" stroke={ink} strokeWidth={2.2} />
        ))}
      </G>

      {/* Floor lamp */}
      <G>
        <Ellipse cx={1232} cy={812} rx={34} ry={9} fill="#E6E0EC" {...stroke} />
        <Line x1={1232} y1={804} x2={1232} y2={232} stroke="#D9D3E0" strokeWidth={7} />
        <Line x1={1232} y1={804} x2={1232} y2={232} stroke={ink} strokeWidth={1.4} strokeDasharray="0" opacity={0.4} />
        <Ellipse cx={1232} cy={226} rx={20} ry={8} fill="#FFE59A" opacity={isNight ? 0.85 : 0.5} />
        <Path d="M 1176 214 Q 1176 182 1232 182 Q 1288 182 1288 214 Q 1288 226 1232 226 Q 1176 226 1176 214 Z" fill="#5F6086" {...stroke} />
        <Path d="M 1220 226 Q 1232 240 1244 226" fill="#FFE59A" stroke={ink} strokeWidth={2} />
        {isNight ? (
          <Polygon points="1204,230 1260,230 1300,812 1164,812" fill="#FFE59A" opacity={0.06} />
        ) : null}
      </G>
    </Svg>
  );
}

export default memo(CozyRoomScene);

/** Colour of the alcove wall, used behind the compact (mobile) layout. */
export const ROOM_WALL = { day: '#C9705A', night: '#4B2D3D' };
