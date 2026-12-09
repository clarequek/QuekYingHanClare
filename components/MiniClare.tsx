import React, { memo } from 'react';
import { Animated, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

/**
 * A little hand-drawn Clare: long auburn hair, black dress, big smile and a
 * kraft-paper bouquet. Limbs live on separate layers so they can swing.
 */
const VIEW_W = 80;
const VIEW_H = 124;
const ink = '#3A2421';
const skin = '#F6CFB2';
const hair = '#7B3F24';
const hairLight = '#9A5532';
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
      {/* Hair behind the body */}
      <View style={fill}>
        <Layer>
          <Path
            d="M 21 30 Q 18 56 14 80 Q 26 86 40 84 Q 54 86 66 80 Q 62 56 59 30 Z"
            fill={hair}
            {...line}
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
          <Path d="M 29 110 Q 29 106 35 106 L 39 106 Q 42 106 42 110 L 42 113 L 29 113 Z" fill="#2B2630" {...line} />
        </Layer>
      </Animated.View>
      <Animated.View style={[fill, { transform: pivot(size, 45, 88, otherLegDeg) }]}>
        <Layer>
          <Rect x={41.5} y={86} width={6.5} height={25} rx={3} fill={skin} {...line} />
          <Path d="M 38 110 Q 38 106 41 106 L 45 106 Q 51 106 51 110 L 51 113 L 38 113 Z" fill="#2B2630" {...line} />
        </Layer>
      </Animated.View>

      {/* Body, head, face, front hair, bouquet arm */}
      <View style={fill}>
        <Layer>
          {/* Neck + dress */}
          <Rect x={36.5} y={46} width={7} height={8} fill={skin} />
          <Path
            d="M 30 55 Q 40 51 50 55 L 52 66 Q 57 80 59 92 Q 40 97 21 92 Q 23 80 28 66 Z"
            fill="#2E2833"
            {...line}
          />
          <Path d="M 31 55 L 33 50 M 49 55 L 47 50" stroke="#2E2833" strokeWidth={2} />
          <Path d="M 25 84 Q 40 88 55 84" stroke="#4A4252" strokeWidth={1.2} fill="none" />

          {/* Head */}
          <Circle cx={40} cy={31} r={18.5} fill={skin} {...line} />

          {/* Happy squinty eyes, big smile, blush */}
          <Path d="M 30 33 Q 33.5 29.5 37 33" stroke={ink} strokeWidth={1.9} fill="none" strokeLinecap="round" />
          <Path d="M 43 33 Q 46.5 29.5 50 33" stroke={ink} strokeWidth={1.9} fill="none" strokeLinecap="round" />
          <Path d="M 34.5 38.5 Q 40 46 45.5 38.5 Z" fill="#FFFDF8" {...line} strokeWidth={1.5} />
          <Path d="M 36.5 42 Q 40 44.5 43.5 42" stroke="#E0747C" strokeWidth={1.4} fill="none" />
          <Ellipse cx={29} cy={38} rx={3.4} ry={2} fill="#F39AA3" opacity={0.8} />
          <Ellipse cx={51} cy={38} rx={3.4} ry={2} fill="#F39AA3" opacity={0.8} />

          {/* Front hair: side part with long side-swept fringe */}
          <Path
            d="M 47 13 Q 30 11 23 22 Q 20 28 21 34 Q 26 25 34 23 Q 42 20 47 13 Z"
            fill={hair}
            {...line}
          />
          <Path
            d="M 47 13 Q 56 15 59 26 Q 60 31 59 34 Q 55 24 47 13 Z"
            fill={hair}
            {...line}
          />
          <Path
            d="M 21.5 27 Q 18 46 21 62 Q 24 66 27 62 Q 24 48 26 30 Z"
            fill={hair}
            {...line}
          />
          <Path
            d="M 58.5 27 Q 62 46 59 62 Q 56 66 53 62 Q 56 48 54 30 Z"
            fill={hair}
            {...line}
          />
          <Path d="M 30 18 Q 36 16 42 15" stroke={hairLight} strokeWidth={1.6} fill="none" strokeLinecap="round" />

          {/* Front arm hugging the bouquet */}
          <Path d="M 51 57 Q 55 66 47 73" stroke={ink} strokeWidth={6.4} strokeLinecap="round" fill="none" />
          <Path d="M 51 57 Q 55 66 47 73" stroke={skin} strokeWidth={3.6} strokeLinecap="round" fill="none" />

          {/* Bouquet */}
          <G>
            <Path d="M 34 60 L 56 58 L 47 84 Z" fill="#D9B48B" {...line} />
            <Circle cx={39} cy={58} r={4.2} fill="#D9384A" {...line} strokeWidth={1.3} />
            <Circle cx={46} cy={55} r={4.4} fill="#FFF6E6" {...line} strokeWidth={1.3} />
            <Circle cx={52} cy={58.5} r={4} fill="#D9384A" {...line} strokeWidth={1.3} />
            <Path d="M 55 55 q 4 -6 6 -8 M 35 55 q -3 -5 -5 -6" stroke="#5E7D53" strokeWidth={1.8} strokeLinecap="round" />
            <Path d="M 41 69 L 48 68" stroke={ink} strokeWidth={1} />
            <Circle cx={45} cy={73} r={2.6} fill={skin} {...line} strokeWidth={1.2} />
          </G>
        </Layer>
      </View>
    </View>
  );
}

export const MINI_CLARE_RATIO = VIEW_H / VIEW_W;
export default memo(MiniClare);
