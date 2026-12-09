import React, { memo } from 'react';
import { Animated, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

/**
 * A little Clare drawn like a soft 3D vinyl toy: no outlines, gradient
 * shading and glossy highlights. Dark hair with curtain bangs and a side
 * braid, cream lace crop top, cream midi skirt and a lavender bouquet.
 * Limbs live on separate layers so they can swing.
 */
const VIEW_W = 80;
const VIEW_H = 124;
const edge = { stroke: 'rgba(70,40,30,0.2)', strokeWidth: 0.7 };

type Rotation = Animated.AnimatedInterpolation<string>;
type Degrees = Animated.AnimatedInterpolation<number>;

function pivot(size: number, px: number, py: number, rotate: Rotation) {
  // Rotate a full-size layer around (px, py) in view units.
  const scale = size / VIEW_W;
  const dx = (px - VIEW_W / 2) * scale;
  const dy = (py - VIEW_H / 2) * scale;
  return [
    { translateX: dx },
    { translateY: dy },
    { rotate },
    { translateX: -dx },
    { translateY: -dy },
  ];
}

function Shading() {
  return (
    <Defs>
      <RadialGradient id="mc-skin" cx="40%" cy="34%" r="70%">
        <Stop offset="0" stopColor="#FFF0E5" />
        <Stop offset="0.55" stopColor="#F8D6C0" />
        <Stop offset="1" stopColor="#E6AE92" />
      </RadialGradient>
      <LinearGradient id="mc-limb" x1="0" y1="0" x2="1" y2="0">
        <Stop offset="0" stopColor="#E6AF93" />
        <Stop offset="0.45" stopColor="#FADFCD" />
        <Stop offset="1" stopColor="#E0A78A" />
      </LinearGradient>
      <RadialGradient id="mc-hair" cx="42%" cy="22%" r="75%">
        <Stop offset="0" stopColor="#5E443B" />
        <Stop offset="0.55" stopColor="#2F201C" />
        <Stop offset="1" stopColor="#1A110F" />
      </RadialGradient>
      <RadialGradient id="mc-braid" cx="35%" cy="30%" r="70%">
        <Stop offset="0" stopColor="#56403A" />
        <Stop offset="1" stopColor="#1E1412" />
      </RadialGradient>
      <LinearGradient id="mc-top" x1="0" y1="0" x2="1" y2="0">
        <Stop offset="0" stopColor="#E6DACB" />
        <Stop offset="0.5" stopColor="#FFFCF7" />
        <Stop offset="1" stopColor="#E2D5C4" />
      </LinearGradient>
      <LinearGradient id="mc-skirt" x1="0" y1="0" x2="1" y2="0">
        <Stop offset="0" stopColor="#D9CBB6" />
        <Stop offset="0.5" stopColor="#F7F0E5" />
        <Stop offset="1" stopColor="#D4C5AF" />
      </LinearGradient>
      <RadialGradient id="mc-shoe" cx="40%" cy="30%" r="80%">
        <Stop offset="0" stopColor="#A9866F" />
        <Stop offset="1" stopColor="#5E4234" />
      </RadialGradient>
      <RadialGradient id="mc-purple" cx="35%" cy="30%" r="75%">
        <Stop offset="0" stopColor="#BDA2EA" />
        <Stop offset="0.65" stopColor="#7B5BB5" />
        <Stop offset="1" stopColor="#56398C" />
      </RadialGradient>
      <RadialGradient id="mc-lilac" cx="35%" cy="30%" r="75%">
        <Stop offset="0" stopColor="#F7F1FD" />
        <Stop offset="0.6" stopColor="#D2BEEC" />
        <Stop offset="1" stopColor="#A58CCD" />
      </RadialGradient>
      <LinearGradient id="mc-paper" x1="0" y1="0" x2="1" y2="0">
        <Stop offset="0" stopColor="#ECE5F3" />
        <Stop offset="0.5" stopColor="#FFFFFF" />
        <Stop offset="1" stopColor="#E6DDEF" />
      </LinearGradient>
      <LinearGradient id="mc-wrap" x1="0" y1="0" x2="1" y2="0">
        <Stop offset="0" stopColor="#B49CDB" />
        <Stop offset="0.5" stopColor="#DCCDF3" />
        <Stop offset="1" stopColor="#AD94D6" />
      </LinearGradient>
      <RadialGradient id="mc-blush" cx="50%" cy="50%" r="50%">
        <Stop offset="0" stopColor="#F49AA2" stopOpacity="0.85" />
        <Stop offset="1" stopColor="#F49AA2" stopOpacity="0" />
      </RadialGradient>
    </Defs>
  );
}

function Layer({ children }: { children: React.ReactNode }) {
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
      <Shading />
      {children}
    </Svg>
  );
}

function Arm({ d }: { d: string }) {
  return (
    <>
      <Path d={d} stroke="#E3A98C" strokeWidth={4.6} strokeLinecap="round" fill="none" />
      <Path d={d} stroke="#F8D9C5" strokeWidth={3.2} strokeLinecap="round" fill="none" />
      <Path
        d={d}
        stroke="#FFF1E7"
        strokeWidth={1}
        strokeLinecap="round"
        fill="none"
        transform="translate(-0.7 0)"
        opacity={0.8}
      />
    </>
  );
}

function MiniClare({
  size,
  legSwing,
  armSwing,
}: {
  size: number;
  /** Leg swing in degrees (numeric animated value). */
  legSwing: Degrees;
  /** Arm swing in degrees (numeric animated value). */
  armSwing: Degrees;
}) {
  const height = (size * VIEW_H) / VIEW_W;
  const fill = { position: 'absolute' as const, top: 0, left: 0, width: size, height };
  const toDeg = (
    value: Animated.AnimatedInterpolation<number> | Animated.AnimatedMultiplication<number>,
  ) => value.interpolate({ inputRange: [-90, 90], outputRange: ['-90deg', '90deg'] });
  const legDeg = toDeg(legSwing);
  const otherLegDeg = toDeg(Animated.multiply(legSwing, -1));
  const armDeg = toDeg(armSwing);

  return (
    <View style={{ width: size, height }}>
      {/* Hair behind the head */}
      <View style={fill}>
        <Layer>
          <Path
            d="M 19.5 31 Q 18 47 27 52 L 53 52 Q 62 47 60.5 31 Q 59 10 40 10 Q 21 10 19.5 31 Z"
            fill="url(#mc-hair)"
            transform="rotate(-7 40 40)"
          />
        </Layer>
      </View>

      {/* Back arm (swings) */}
      <Animated.View style={[fill, { transform: pivot(size, 29, 57, armDeg) }]}>
        <Layer>
          <Arm d="M 29 57 Q 24 66 24 76" />
          <Circle cx={24} cy={77} r={2.4} fill="url(#mc-skin)" />
        </Layer>
      </Animated.View>

      {/* Legs (swing in opposite directions) */}
      <Animated.View style={[fill, { transform: pivot(size, 35, 88, legDeg) }]}>
        <Layer>
          <Rect x={32} y={86} width={6.5} height={24} rx={3.2} fill="url(#mc-limb)" />
          <Path d="M 29 110.5 Q 29 106 35 106 L 39 106 Q 42.5 106 42.5 110.5 L 42.5 113 L 29 113 Z" fill="url(#mc-shoe)" />
          <Ellipse cx={33.5} cy={108} rx={2.6} ry={0.9} fill="#FFFFFF" opacity={0.35} />
        </Layer>
      </Animated.View>
      <Animated.View style={[fill, { transform: pivot(size, 45, 88, otherLegDeg) }]}>
        <Layer>
          <Rect x={41.5} y={86} width={6.5} height={24} rx={3.2} fill="url(#mc-limb)" />
          <Path d="M 37.5 110.5 Q 37.5 106 41 106 L 45 106 Q 51 106 51 110.5 L 51 113 L 37.5 113 Z" fill="url(#mc-shoe)" />
          <Ellipse cx={42.5} cy={108} rx={2.6} ry={0.9} fill="#FFFFFF" opacity={0.35} />
        </Layer>
      </Animated.View>

      {/* Body, head, face, braid, bouquet arm */}
      <View style={fill}>
        <Layer>
          {/* Neck with a soft chin shadow */}
          <Rect x={36.2} y={45} width={7.6} height={11} rx={2} fill="url(#mc-limb)" />
          <Ellipse cx={40} cy={48.6} rx={4.2} ry={1.5} fill="#D99C80" opacity={0.5} />

          {/* Cream lace crop top, a peek of midriff, cream midi skirt */}
          <Path d="M 31 55 L 32 50 M 49 55 L 48 50" stroke="#F3EBDF" strokeWidth={2.6} strokeLinecap="round" />
          <Rect x={30} y={70} width={20} height={6} rx={1} fill="url(#mc-limb)" />
          <Path d="M 30 55 Q 40 60 50 55 L 51 71 Q 40 73 29 71 Z" fill="url(#mc-top)" {...edge} />
          <Path
            d="M 31 56.5 q 1.5 2 3 0 q 1.5 2 3 0 q 1.5 2 3 0 q 1.5 2 3 0 q 1.5 2 3 0 q 1.5 2 3 0"
            stroke="#E2D3C0"
            strokeWidth={1}
            fill="none"
          />
          <Path
            d="M 29.5 75 Q 40 77 50.5 75 Q 54 89 57 103 Q 40 106 23 103 Q 26 89 29.5 75 Z"
            fill="url(#mc-skirt)"
            {...edge}
          />
          <Path d="M 35 80 Q 34 92 32 102 M 46 80 Q 47 92 49 102" stroke="#D8CAB5" strokeWidth={1.1} fill="none" />
          <Path d="M 40.5 78 Q 40.8 90 40.5 103" stroke="#FFFFFF" strokeWidth={1.4} fill="none" opacity={0.55} />

          {/* Head, tilted a little */}
          <G transform="rotate(-7 40 40)">
            {/* Ears */}
            <Ellipse cx={21.6} cy={36.5} rx={2.8} ry={3.4} fill="url(#mc-skin)" />
            <Ellipse cx={58.4} cy={36.5} rx={2.8} ry={3.4} fill="url(#mc-skin)" />
            <Ellipse cx={21.9} cy={36.6} rx={1.2} ry={1.8} fill="#E4A98D" opacity={0.6} />
            <Ellipse cx={58.1} cy={36.6} rx={1.2} ry={1.8} fill="#E4A98D" opacity={0.6} />

            {/* Face */}
            <Path
              d="M 40 12 C 53 12 59 21 59 31.5 C 59 42.5 51.5 49 40 49 C 28.5 49 21 42.5 21 31.5 C 21 21 27 12 40 12 Z"
              fill="url(#mc-skin)"
            />

            {/* Soft shadow cast by the bangs */}
            <Path
              d="M 21 39 Q 22.5 31 29 28.6 Q 36 26.6 40.5 21.5 Q 44.5 26.6 51 28.6 Q 57.5 31 59 39 Q 55 31.5 40 29.5 Q 25 31.5 21 39 Z"
              fill="#C98B70"
              opacity={0.16}
            />

            {/* Toy-like face: wide-set glossy eyes, tiny nose, small mouth */}
            <Ellipse cx={33.2} cy={35.3} rx={2.25} ry={2.75} fill="#1C1311" />
            <Ellipse cx={46.8} cy={35.3} rx={2.25} ry={2.75} fill="#1C1311" />
            <Circle cx={33.9} cy={34.2} r={0.9} fill="#FFFFFF" />
            <Circle cx={47.5} cy={34.2} r={0.9} fill="#FFFFFF" />
            <Circle cx={32.6} cy={36.5} r={0.4} fill="#FFFFFF" opacity={0.8} />
            <Circle cx={46.2} cy={36.5} r={0.4} fill="#FFFFFF" opacity={0.8} />
            <Ellipse cx={40.1} cy={39.9} rx={1.1} ry={1.4} fill="#E7AD91" opacity={0.65} />
            <Ellipse cx={39.8} cy={39.4} rx={0.5} ry={0.6} fill="#FFF3EA" opacity={0.9} />
            <Path d="M 38.9 43.1 Q 40.1 43.9 41.3 43.1" stroke="#C46F74" strokeWidth={1.1} fill="none" strokeLinecap="round" />
            <Ellipse cx={29.4} cy={40.6} rx={4.3} ry={2.9} fill="url(#mc-blush)" />
            <Ellipse cx={50.6} cy={40.6} rx={4.3} ry={2.9} fill="url(#mc-blush)" />

            {/* Hair: centre part with curtain bangs */}
            <Path
              d="M 20.5 37 Q 18 13.5 40 11.5 Q 62 13.5 59.5 37 Q 56.5 30 51 27.2 Q 44.5 25 40.5 19.5 Q 36 25 29 27.2 Q 23.5 30 20.5 37 Z"
              fill="url(#mc-hair)"
            />
            <Path d="M 21.5 32 Q 19.5 39 22 46" stroke="#2A1C19" strokeWidth={1.7} fill="none" strokeLinecap="round" />
            <Path d="M 58.5 32 Q 60.5 39 58 46" stroke="#2A1C19" strokeWidth={1.7} fill="none" strokeLinecap="round" />
            {/* Glossy sheen */}
            <Path d="M 27 18.5 Q 33 14.5 39 14.2" stroke="#FFFFFF" strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.28} />
            <Path d="M 43 14.5 Q 50 15.5 54 19.5" stroke="#FFFFFF" strokeWidth={1.2} fill="none" strokeLinecap="round" opacity={0.2} />

            {/* Eyebrows peeking under the bangs */}
            <Path d="M 31 29.6 Q 33.5 28.7 36 29.2" stroke="#3A2A26" strokeWidth={1} fill="none" strokeLinecap="round" opacity={0.85} />
            <Path d="M 44 29.2 Q 46.5 28.7 49 29.6" stroke="#3A2A26" strokeWidth={1} fill="none" strokeLinecap="round" opacity={0.85} />
          </G>

          {/* Side braid over her right shoulder */}
          <G>
            {[
              [24, 46],
              [22.6, 52.5],
              [21.8, 59],
              [21.8, 65.5],
            ].map(([x, y], i) => (
              <G key={i}>
                <Ellipse
                  cx={x - 2}
                  cy={y}
                  rx={3.8}
                  ry={3.9}
                  fill="url(#mc-braid)"
                  stroke="rgba(0,0,0,0.3)"
                  strokeWidth={0.6}
                  transform={`rotate(-25 ${x - 2} ${y})`}
                />
                <Ellipse
                  cx={x + 2}
                  cy={y + 3}
                  rx={3.8}
                  ry={3.9}
                  fill="url(#mc-braid)"
                  stroke="rgba(0,0,0,0.3)"
                  strokeWidth={0.6}
                  transform={`rotate(25 ${x + 2} ${y + 3})`}
                />
                <Path
                  d={`M ${x - 3.6} ${y - 1.4} q 1.4 -1.6 3 -1.2`}
                  stroke="#FFFFFF"
                  strokeWidth={0.8}
                  opacity={0.25}
                  strokeLinecap="round"
                />
              </G>
            ))}
            <Rect x={19.4} y={71.5} width={6} height={2.8} rx={1.3} fill="url(#mc-lilac)" />
            <Path
              d="M 19.6 74.2 Q 17.5 79.5 20.2 82 Q 22 79 22.4 74.6 Q 24 79.5 26.2 81.5 Q 27 77.5 25.2 74.2 Z"
              fill="url(#mc-braid)"
            />
          </G>

          {/* Front arm hugging the bouquet */}
          <Arm d="M 51 57 Q 55 66 47 73" />

          {/* Lavender bouquet with white paper and a gold ribbon */}
          <G>
            <Path d="M 31 59 L 58 55 L 47 86 Z" fill="url(#mc-paper)" {...edge} />
            <Path d="M 34 61 L 55 58 L 47 84 Z" fill="url(#mc-wrap)" />
            <Path
              d="M 33 55 q -2 -5 -4 -6 M 57 53 q 3 -5 5 -7 M 45 51 q 0 -5 1 -7"
              stroke="#7E9C7A"
              strokeWidth={1.8}
              strokeLinecap="round"
            />
            <Circle cx={38} cy={57} r={4} fill="url(#mc-purple)" />
            <Circle cx={45} cy={54.5} r={4.2} fill="url(#mc-lilac)" />
            <Circle cx={51.5} cy={57.5} r={3.8} fill="url(#mc-purple)" />
            <Circle cx={44} cy={60} r={3.2} fill="url(#mc-lilac)" />
            <Circle cx={36} cy={53.5} r={1.1} fill="#FFFFFF" />
            <Circle cx={53} cy={53} r={1.1} fill="#FFFFFF" />
            <Path
              d="M 42.5 75 L 50 74 M 46 74.5 L 43 82 M 46 74.5 L 49.5 81"
              stroke="#D8B25A"
              strokeWidth={1.8}
              strokeLinecap="round"
            />
            <Circle cx={45} cy={71} r={2.7} fill="url(#mc-skin)" />
          </G>
        </Layer>
      </View>
    </View>
  );
}

export const MINI_CLARE_RATIO = VIEW_H / VIEW_W;
export default memo(MiniClare);
