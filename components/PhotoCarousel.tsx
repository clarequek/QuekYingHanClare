import { Ionicons } from '@expo/vector-icons';
import React, { memo, useRef, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export type ExperiencePhoto = { source: ImageSourcePropType; alt: string };

/**
 * An Instagram-style post: header, swipeable square photos with dots,
 * and an action row (the heart can be tapped).
 */
function PhotoCarousel({
  photos,
  account,
  logo,
  location = 'Singapore',
  dark = false,
}: {
  photos: ExperiencePhoto[];
  account: string;
  /** Profile picture for the post header; falls back to the account's initial. */
  logo?: ImageSourcePropType;
  location?: string;
  dark?: boolean;
}) {
  const scrollRef = useRef<ScrollView>(null);
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const many = photos.length > 1;

  const onLayout = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width);
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!width) return;
    const next = Math.round(event.nativeEvent.contentOffset.x / width);
    if (next !== index) setIndex(Math.max(0, Math.min(photos.length - 1, next)));
  };
  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(photos.length - 1, next));
    scrollRef.current?.scrollTo({ x: clamped * width, animated: true });
    setIndex(clamped);
  };

  const ink = dark ? '#F7ECF1' : '#262626';
  const muted = dark ? '#B9B3C2' : '#737373';

  return (
    <View style={[styles.post, dark && styles.postDark]}>
      <View style={styles.header}>
        <View style={styles.avatarRing}>
          <View style={[styles.avatar, dark && styles.postDark]}>
            {logo ? (
              <Image source={logo} style={styles.avatarLogo} accessibilityIgnoresInvertColors />
            ) : (
              <Text style={styles.avatarText}>{account.charAt(0)}</Text>
            )}
          </View>
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.account, { color: ink }]} numberOfLines={1}>
            {account}
          </Text>
          <Text style={[styles.location, { color: muted }]}>{location}</Text>
        </View>
        <Ionicons name="ellipsis-horizontal" size={16} color={ink} />
      </View>

      <View style={styles.viewport} onLayout={onLayout}>
        {width ? (
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            snapToInterval={width}
            decelerationRate="fast"
            showsHorizontalScrollIndicator={false}
            onScroll={onScroll}
            scrollEventThrottle={32}
            style={Platform.OS === 'web' ? styles.webSnap : undefined}
          >
            {photos.map((photo, photoIndex) => (
              <Image
                key={photoIndex}
                source={photo.source}
                accessibilityLabel={photo.alt}
                style={[{ width, height: width }, Platform.OS === 'web' && styles.webSnapItem]}
                resizeMode="cover"
              />
            ))}
          </ScrollView>
        ) : null}

        {many ? (
          <>
            <View style={styles.counter}>
              <Text style={styles.counterText}>
                {index + 1}/{photos.length}
              </Text>
            </View>
            {index > 0 ? (
              <Pressable
                accessibilityLabel="Previous photo"
                onPress={() => goTo(index - 1)}
                style={[styles.arrow, styles.arrowLeft]}
              >
                <Ionicons name="chevron-back" size={16} color="#262626" />
              </Pressable>
            ) : null}
            {index < photos.length - 1 ? (
              <Pressable
                accessibilityLabel="Next photo"
                onPress={() => goTo(index + 1)}
                style={[styles.arrow, styles.arrowRight]}
              >
                <Ionicons name="chevron-forward" size={16} color="#262626" />
              </Pressable>
            ) : null}
          </>
        ) : null}
      </View>

      <View style={styles.actions}>
        <View style={styles.actionGroup}>
          <Pressable
            accessibilityLabel={liked ? 'Unlike' : 'Like'}
            onPress={() => setLiked((current) => !current)}
            hitSlop={8}
          >
            <Ionicons
              name={liked ? 'heart' : 'heart-outline'}
              size={22}
              color={liked ? '#ED4956' : ink}
            />
          </Pressable>
          <Ionicons name="chatbubble-outline" size={20} color={ink} />
          <Ionicons name="paper-plane-outline" size={20} color={ink} />
        </View>
        {many ? (
          <View style={styles.dots}>
            {photos.map((_, dotIndex) => (
              <View
                key={dotIndex}
                style={[
                  styles.dot,
                  { backgroundColor: dotIndex === index ? '#3897F0' : dark ? '#5B5664' : '#C7C7C7' },
                ]}
              />
            ))}
          </View>
        ) : null}
        <Ionicons name="bookmark-outline" size={20} color={ink} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  post: {
    width: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DBDBDB',
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  postDark: { backgroundColor: '#1F1E29', borderColor: '#45414F' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10 },
  avatarRing: {
    width: 34,
    height: 34,
    borderRadius: 17,
    padding: 2,
    backgroundColor: '#E1306C',
  },
  avatar: {
    flex: 1,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarLogo: { width: '100%', height: '100%' },
  avatarText: { color: '#D94B68', fontFamily: 'DMSansBold', fontSize: 13 },
  headerText: { flex: 1 },
  account: { fontFamily: 'DMSansBold', fontSize: 13 },
  location: { fontFamily: 'DMSans', fontSize: 11 },
  viewport: { width: '100%', aspectRatio: 1, backgroundColor: '#EFEAE4' },
  webSnap: { scrollSnapType: 'x mandatory' } as object,
  webSnapItem: { scrollSnapAlign: 'start' } as object,
  counter: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(18,18,18,0.7)',
  },
  counterText: { color: '#FFFFFF', fontFamily: 'DMSansSemiBold', fontSize: 11 },
  arrow: {
    position: 'absolute',
    top: '50%',
    marginTop: -14,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  arrowLeft: { left: 10 },
  arrowRight: { right: 10 },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  actionGroup: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  dots: { flexDirection: 'row', gap: 4 },
  dot: { width: 6, height: 6, borderRadius: 3 },
});

export default memo(PhotoCarousel);
