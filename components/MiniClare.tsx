import React, { memo } from 'react';
import { Animated, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

/**
 * A little hand-drawn Clare: dark side braid, cream lace crop top, cream midi
 * skirt and a lavender bouquet. Limbs live on separate layers so they can swing.
 */
const VIEW_W = 80;
const VIEW_H = 124;
const ink = '#3A2421';
const skin = '#F8D8C3';
const hair = '#2E1F1C';
const hairLight = '#4E3A35';
const cream = '#FBF6EE';
const skirt = '#EFE6D6';
const shoe = '#8A6A55';
const line = { stroke: ink, strokeWidth: 1.7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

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

function Layer({ children }: { children: React.ReactNode }) {
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
      {children}
    </Svg>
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
  const toDeg = (value: Animated.AnimatedInterpolation<number> | Animated.AnimatedMultiplication<number>) =>
    value.interpolate({ inputRange: [-90, 90], outputRange: ['-90deg', '90deg'] });
  const legDeg = toDeg(legSwing);
  const otherLegDeg = toDeg(Animated.multiply(legSwing, -1));
  const armDeg = toDeg(armSwing);

  return (
    <View style={{ width: size, height }}>
      {/* Hair behind the head (gathered back into the braid) */}
      <View style={fill}>
        <Layer>
          <Path
            d="M 19.5 31 Q 18 47 27 52 L 53 52 Q 62 47 60.5 31 Q 59 10 40 10 Q 21 10 19.5 31 Z"
            fill={hair}
            {...line}
            transform="rotate(-7 40 40)"
          />
        </Layer>
      </View>

      {/* Back arm (swings) */}
      <Animated.View style={[fill, { transform: pivot(size, 29, 57, armDeg) }]}>
        <Layer>
          <Path d="M 29 57 Q 24 66 24 76" stroke={ink} strokeWidth={6.4} strokeLinecap="round" fill="none" />
          <Path d="M 29 57 Q 24 66 24 76" stroke={skin} strokeWidth={3.6} strokeLinecap="round" fill="none" />
        </Layer>
      </Animated.View>

      {/* Legs (swing in opposite directions) */}
      <Animated.View style={[fill, { transform: pivot(size, 35, 88, legDeg) }]}>
        <Layer>
          <Rect x={32} y={86} width={6.5} height={25} rx={3} fill={skin} {...line} />
          <Path d="M 29 110 Q 29 106 35 106 L 39 106 Q 42 106 42 110 L 42 113 L 29 113 Z" fill={shoe} {...line} />
        </Layer>
      </Animated.View>
      <Animated.View style={[fill, { transform: pivot(size, 45, 88, otherLegDeg) }]}>
        <Layer>
          <Rect x={41.5} y={86} width={6.5} height={25} rx={3} fill={skin} {...line} />
          <Path d="M 38 110 Q 38 106 41 106 L 45 106 Q 51 106 51 110 L 51 113 L 38 113 Z" fill={shoe} {...line} />
        </Layer>
      </Animated.View>

      {/* Body, head, face, braid, bouquet arm */}
      <View style={fill}>
        <Layer>
          {/* Neck, cream lace crop top, a peek of midriff, cream midi skirt */}
          <Rect x={36.5} y={46} width={7} height={9} fill={skin} />
          <Path d="M 31 55 L 32 50 M 49 55 L 48 50" stroke={cream} strokeWidth={2.6} strokeLinecap="round" />
          <Path d="M 31 55 L 32 50 M 49 55 L 48 50" stroke={ink} strokeWidth={0.8} opacity={0.5} />
          <Rect x={30} y={70} width={20} height={6} fill={skin} {...line} />
          <Path d="M 30 55 Q 40 60 50 55 L 51 71 Q 40 73 29 71 Z" fill={cream} {...line} />
          <Path
            d="M 31 56.5 q 1.5 2 3 0 q 1.5 2 3 0 q 1.5 2 3 0 q 1.5 2 3 0 q 1.5 2 3 0 q 1.5 2 3 0"
            stroke="#D9CBB8"
            strokeWidth={1}
            fill="none"
          />
          <Path
            d="M 29.5 75 Q 40 77 50.5 75 Q 54 89 57 103 Q 40 106 23 103 Q 26 89 29.5 75 Z"
            fill={skirt}
            {...line}
          />
          <Path d="M 35 80 Q 34 92 32 102 M 46 80 Q 47 92 49 102" stroke="#DCCFBB" strokeWidth={1} fill="none" />

          {/* Head, tilted a little like in the photo */}
          <G transform="rotate(-7 40 40)">
            {/* Oval face with a soft chin */}
            <Path
              d="M 40 12 C 52.5 12 58.5 21 58.5 31 C 58.5 41.5 50 50.5 40 50.5 C 30 50.5 21.5 41.5 21.5 31 C 21.5 21 27.5 12 40 12 Z"
              fill={skin}
              {...line}
            />

            {/* Almond eyes with a lash line and a little outer flick */}
            <Ellipse cx={33.9} cy={33.9} rx={1.8} ry={2} fill="#2A1C19" />
            <Ellipse cx={46.1} cy={33.9} rx={1.8} ry={2} fill="#2A1C19" />
            <Circle cx={34.5} cy={33.2} r={0.55} fill="#FFFFFF" />
            <Circle cx={46.7} cy={33.2} r={0.55} fill="#FFFFFF" />
            <Path d="M 30.6 33.6 Q 33.6 31 37.2 33" stroke={ink} strokeWidth={1.7} fill="none" strokeLinecap="round" />
            <Path d="M 42.8 33 Q 46.4 31 49.4 33.6" stroke={ink} strokeWidth={1.7} fill="none" strokeLinecap="round" />
            <Path d="M 30.7 33.5 L 29.6 32.6 M 49.3 33.5 L 50.4 32.6" stroke={ink} strokeWidth={1.1} strokeLinecap="round" />

            {/* Small nose */}
            <Path d="M 40.6 36.6 Q 41.6 38.4 40.1 39" stroke="#D39C84" strokeWidth={1.1} fill="none" strokeLinecap="round" />

            {/* Soft closed-lip smile */}
            <Ellipse cx={40.2} cy={43.1} rx={2.5} ry={1.15} fill="#E58C95" />
            <Path d="M 37.3 42.6 Q 40.2 43.9 43.4 42.2" stroke="#B95564" strokeWidth={1.1} fill="none" strokeLinecap="round" />

            {/* Light blush */}
            <Ellipse cx={30.2} cy={39.2} rx={2.9} ry={1.6} fill="#F3A1A6" opacity={0.55} />
            <Ellipse cx={49.8} cy={39.2} rx={2.9} ry={1.6} fill="#F3A1A6" opacity={0.55} />

            {/* Hair: centre part with curtain bangs, soft face-framing strands */}
            <Path
              d="M 20.5 37 Q 18 13.5 40 11.5 Q 62 13.5 59.5 37 Q 56.5 30 51 27.2 Q 44.5 25 40.5 19.5 Q 36 25 29 27.2 Q 23.5 30 20.5 37 Z"
              fill={hair}
              {...line}
            />
            <Path d="M 21.5 30 Q 19.5 39 22.5 47" stroke={hair} strokeWidth={1.9} fill="none" strokeLinecap="round" />
            <Path d="M 58.5 30 Q 60.5 39 57.5 47" stroke={hair} strokeWidth={1.9} fill="none" strokeLinecap="round" />
            <Path d="M 38.5 16 Q 33 20 25 25" stroke={hairLight} strokeWidth={1.3} fill="none" strokeLinecap="round" />
            <Path d="M 42.5 16 Q 48 20 55.5 25" stroke={hairLight} strokeWidth={1.3} fill="none" strokeLinecap="round" />

            {/* Eyebrows */}
            <Path d="M 30.8 29 Q 33.6 27.9 36.6 28.4" stroke="#3A2A26" strokeWidth={1.3} fill="none" strokeLinecap="round" />
            <Path d="M 43.4 28.4 Q 46.4 27.9 49.2 29" stroke="#3A2A26" strokeWidth={1.3} fill="none" strokeLinecap="round" />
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
                <Ellipse cx={x - 2} cy={y} rx={3.8} ry={3.9} fill={hair} {...line} strokeWidth={1.3} transform={`rotate(-25 ${x - 2} ${y})`} />
                <Ellipse cx={x + 2} cy={y + 3} rx={3.8} ry={3.9} fill={hair} {...line} strokeWidth={1.3} transform={`rotate(25 ${x + 2} ${y + 3})`} />
              </G>
            ))}
            <Rect x={19.4} y={71.5} width={6} height={2.8} rx={1.2} fill="#B9A3DE" {...line} strokeWidth={1} />
            <Path d="M 19.6 74.2 Q 17.5 79.5 20.2 82 Q 22 79 22.4 74.6 Q 24 79.5 26.2 81.5 Q 27 77.5 25.2 74.2 Z" fill={hair} {...line} strokeWidth={1.2} />
          </G>

          {/* Front arm hugging the bouquet */}
          <Path d="M 51 57 Q 55 66 47 73" stroke={ink} strokeWidth={6.4} strokeLinecap="round" fill="none" />
          <Path d="M 51 57 Q 55 66 47 73" stroke={skin} strokeWidth={3.6} strokeLinecap="round" fill="none" />

          {/* Lavender bouquet with white paper and a gold ribbon */}
          <G>
            <Path d="M 31 59 L 58 55 L 47 86 Z" fill="#FFFDF9" {...line} />
            <Path d="M 34 61 L 55 58 L 47 84 Z" fill="#CDB8E8" {...line} strokeWidth={1.3} />
            <Path d="M 33 55 q -2 -5 -4 -6 M 57 53 q 3 -5 5 -7 M 45 51 q 0 -5 1 -7" stroke="#7E9C7A" strokeWidth={1.8} strokeLinecap="round" />
            <Circle cx={38} cy={57} r={4} fill="#7B5BB5" {...line} strokeWidth={1.2} />
            <Circle cx={45} cy={54.5} r={4.2} fill="#D9CCF0" {...line} strokeWidth={1.2} />
            <Circle cx={51.5} cy={57.5} r={3.8} fill="#7B5BB5" {...line} strokeWidth={1.2} />
            <Circle cx={44} cy={60} r={3.2} fill="#B9A3DE" {...line} strokeWidth={1.2} />
            <Circle cx={36} cy={53.5} r={1.1} fill="#FFFFFF" />
            <Circle cx={53} cy={53} r={1.1} fill="#FFFFFF" />
            <Path d="M 42.5 75 L 50 74 M 46 74.5 L 43 82 M 46 74.5 L 49.5 81" stroke="#D8B25A" strokeWidth={1.8} strokeLinecap="round" />
            <Circle cx={45} cy={71} r={2.6} fill={skin} {...line} strokeWidth={1.2} />
          </G>
        </Layer>
      </View>
    </View>
  );
}

export const MINI_CLARE_RATIO = VIEW_H / VIEW_W;
export default memo(MiniClare);
