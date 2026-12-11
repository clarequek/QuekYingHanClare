import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import ThoughtPage from "../../components/ThoughtPage";
import { thoughtPalette as palette } from "../../components/thoughtPalette";

const flowerFeaturePatterns = [
  {
    title: "Gesture features",
    description:
      "Small, personal touches that turn a routine action into a message.",
    image: require("../../assets/images/flowers-product-talk/gesture-features.jpg"),
    color: "#DCE8FF",
  },
  {
    title: "Streaks & surprise",
    description:
      "Rituals, rewards, and unexpected moments that feel like a gift.",
    image: require("../../assets/images/flowers-product-talk/streaks-and-surprise.jpg"),
    color: "#FFF0A8",
  },
  {
    title: "Disappearing features",
    description:
      "Brief experiences whose scarcity makes the moment feel more meaningful.",
    image: require("../../assets/images/flowers-product-talk/disappearing-features.jpg"),
    color: "#FAD4DF",
  },
  {
    title: "When delight is worth building",
    description:
      "A practical hierarchy: make it work beautifully before adding the memorable peak.",
    image: require("../../assets/images/flowers-product-talk/worth-building.jpg"),
    color: "#DDECCB",
  },
] as const;

export default function FlowersThought() {
  const window = useWindowDimensions();
  // Pre-rendered without a window; match that on the first client render.
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => setHasMounted(true), []);
  const width = hasMounted ? window.width : 0;
  const isCompact = width < 760;
  const isMedium = width < 1080;

  return (
    <ThoughtPage title="What can products learn from flowers?">
      <Text style={styles.eyebrow}>Product talk · Product delighters</Text>
      <Text style={[styles.pageTitle, isCompact && styles.pageTitleCompact]}>
        What can products learn from flowers?
      </Text>
      <Text style={styles.pageIntro}>
        I came across an Instagram post asking why people keep buying flowers
        when they're, well, useless. It got me thinking about product
        management. The nice-to-haves, the features that aren't functional, are
        always the first to be deprioritised. But what if they matter more than
        we think? Could the little things that don't "do" anything still have a
        big impact on how users feel?
      </Text>

      <View
        style={[
          styles.flowerTalkHero,
          isCompact && styles.flowerTalkHeroCompact,
        ]}
      >
        <View
          style={[styles.flowerTalkCopy, { width: isMedium ? "100%" : "43%" }]}
        >
          <View style={styles.flowerTalkLabel}>
            <Ionicons name="flower-outline" size={16} color="#F13B0A" />
            <Text style={styles.flowerTalkLabelText}>
              Independent product talk
            </Text>
          </View>
          <Text
            style={[
              styles.flowerTalkTitle,
              isCompact && styles.flowerTalkTitleCompact,
            ]}
          >
            Flowers are a{"\n"}terrible gift.
          </Text>
          <Text style={styles.flowerTalkBody}>
            They are expensive, temporary, and require work—yet people keep
            buying them. I used that contradiction to explore product
            “delighters”: features people may never request or miss, but will
            remember.
          </Text>
          <View style={styles.flowerTalkPills}>
            {["Product thinking", "Behavioural research", "Storytelling"].map(
              (label) => (
                <View key={label} style={styles.flowerTalkPill}>
                  <Text style={styles.flowerTalkPillText}>{label}</Text>
                </View>
              ),
            )}
          </View>
        </View>

        <View
          style={[
            styles.flowerTalkCoverFrame,
            { width: isMedium ? "100%" : "50%" },
          ]}
        >
          <View style={styles.flowerTalkTape} />
          <View style={styles.flowerTalkCoverViewport}>
            <Image
              source={require("../../assets/images/flowers-product-talk/cover.jpg")}
              style={styles.flowerTalkCover}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.flowerTalkCaption}>
            A presentation in 19 slides
          </Text>
        </View>
      </View>

      <View style={styles.flowerThesis}>
        <Text style={styles.flowerThesisEyebrow}>The central idea</Text>
        <Text style={styles.flowerThesisQuote}>
          “A flower feature isn’t useful in a practical sense, but people love
          it.”
        </Text>
        <Text style={styles.flowerThesisBody}>
          Like a bouquet, a thoughtful feature can create emotion beyond
          utility. These moments are unexpected, deeply human, and
          disproportionately memorable.
        </Text>
      </View>

      <View style={styles.flowerPatternsHeader}>
        <Text style={styles.flowerPatternsTitle}>Inside the presentation</Text>
        <Text style={styles.flowerPatternsNote}>
          Selected pages from the deck
        </Text>
      </View>
      <View style={styles.flowerPatterns}>
        {flowerFeaturePatterns.map((pattern, index) => (
          <View
            key={pattern.title}
            style={[
              styles.flowerPatternCard,
              {
                backgroundColor: pattern.color,
                width: isMedium ? "100%" : "48.5%",
              },
            ]}
          >
            <View style={styles.flowerPatternImageFrame}>
              <Image
                source={pattern.image}
                style={styles.flowerPatternImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.flowerPatternNumber}>0{index + 1}</Text>
            <Text style={styles.flowerPatternTitle}>{pattern.title}</Text>
            <Text style={styles.flowerPatternDescription}>
              {pattern.description}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.flowerTakeaway}>
        <Text style={styles.flowerTakeawayEyebrow}>My takeaway</Text>
        <Text style={styles.flowerTakeawayTitle}>
          Delight should be a milestone, not the foundation.
        </Text>
        <Text style={styles.flowerTakeawayBody}>
          First make it functional, reliable, usable, and pleasurable. Then add
          a peak—or an ending—that users will remember. Measure whether it earns
          retention or shares, and retire it when it stops blooming.
        </Text>
      </View>
    </ThoughtPage>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    color: palette.coral,
    fontFamily: "SpaceMono",
    fontSize: 12,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 20,
  },
  pageTitle: {
    maxWidth: 760,
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 52,
    lineHeight: 56,
    letterSpacing: -2,
  },
  pageTitleCompact: { fontSize: 38, lineHeight: 42, letterSpacing: -1 },
  pageIntro: {
    maxWidth: 680,
    marginTop: 22,
    marginBottom: 48,
    color: palette.muted,
    fontFamily: "DMSans",
    fontSize: 17,
    lineHeight: 27,
  },
  flowerTalkHero: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 42,
    padding: 40,
    borderRadius: 6,
    backgroundColor: "#174FBA",
  },
  flowerTalkHeroCompact: { padding: 22 },
  flowerTalkCopy: { minWidth: 0 },
  flowerTalkLabel: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
    backgroundColor: "#FFFEF8",
    transform: [{ rotate: "-1deg" }],
  },
  flowerTalkLabelText: {
    color: "#174FBA",
    fontFamily: "SpaceMono",
    fontSize: 10,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  flowerTalkTitle: {
    marginTop: 28,
    color: "#FFFEF8",
    fontFamily: "ArchivoBlack",
    fontSize: 46,
    lineHeight: 50,
    letterSpacing: -2,
    textTransform: "uppercase",
  },
  flowerTalkTitleCompact: { fontSize: 39, lineHeight: 43 },
  flowerTalkBody: {
    maxWidth: 610,
    marginTop: 22,
    color: "#E7ECFA",
    fontFamily: "DMSans",
    fontSize: 17,
    lineHeight: 27,
  },
  flowerTalkPills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 28,
  },
  flowerTalkPill: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.55)",
    borderRadius: 20,
  },
  flowerTalkPillText: {
    color: "#FFFEF8",
    fontFamily: "DMSansSemiBold",
    fontSize: 11,
  },
  flowerTalkCoverFrame: {
    padding: 12,
    paddingBottom: 42,
    borderRadius: 3,
    backgroundColor: "#FFFEF8",
    transform: [{ rotate: "2deg" }],
    overflow: "visible",
  },
  flowerTalkCoverViewport: {
    width: "100%",
    aspectRatio: 16 / 9,
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#FFFEF8",
  },
  flowerTalkCover: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: "100%",
    height: "100%",
    borderRadius: 2,
    backgroundColor: "#FFFEF8",
  },
  flowerTalkTape: {
    position: "absolute",
    zIndex: 2,
    top: -10,
    left: "37%",
    width: 110,
    height: 28,
    backgroundColor: "rgba(255,222,131,0.9)",
    transform: [{ rotate: "-4deg" }],
  },
  flowerTalkCaption: {
    position: "absolute",
    left: 16,
    bottom: 13,
    color: palette.ink,
    fontFamily: "SpaceMono",
    fontSize: 10,
  },
  flowerThesis: {
    marginTop: 64,
    maxWidth: 920,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: 42,
    paddingVertical: 38,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#174FBA",
    borderRadius: 5,
    backgroundColor: "#FFFEF8",
  },
  flowerThesisEyebrow: {
    color: "#F13B0A",
    fontFamily: "SpaceMono",
    fontSize: 11,
    letterSpacing: 1.6,
    textTransform: "uppercase",
  },
  flowerThesisQuote: {
    marginTop: 18,
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 30,
    lineHeight: 38,
  },
  flowerThesisBody: {
    marginTop: 18,
    color: palette.muted,
    fontFamily: "DMSans",
    fontSize: 15,
    lineHeight: 24,
  },
  flowerPatternsHeader: {
    marginTop: 72,
    marginBottom: 28,
    paddingBottom: 18,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 14,
    borderBottomWidth: 2,
    borderBottomColor: palette.ink,
    borderStyle: "dashed",
  },
  flowerPatternsTitle: {
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 28,
  },
  flowerPatternsNote: {
    color: palette.muted,
    fontFamily: "SpaceMono",
    fontSize: 10,
  },
  flowerPatterns: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 24,
  },
  flowerPatternCard: {
    minWidth: 0,
    padding: 14,
    paddingBottom: 26,
    borderWidth: 1.5,
    borderColor: "#B9AF9F",
    borderRadius: 5,
  },
  flowerPatternImageFrame: {
    width: "100%",
    aspectRatio: 16 / 9,
    position: "relative",
    backgroundColor: "#FFFEF8",
    borderRadius: 2,
    overflow: "hidden",
  },
  flowerPatternImage: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: "100%",
    height: "100%",
    borderRadius: 1,
    backgroundColor: "#FFFEF8",
  },
  flowerPatternNumber: {
    marginTop: 20,
    color: "#F13B0A",
    fontFamily: "SpaceMono",
    fontSize: 11,
  },
  flowerPatternTitle: {
    marginTop: 8,
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 24,
  },
  flowerPatternDescription: {
    marginTop: 8,
    color: palette.muted,
    fontFamily: "DMSans",
    fontSize: 14,
    lineHeight: 21,
  },
  flowerTakeaway: {
    marginTop: 72,
    maxWidth: 920,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: 42,
    paddingVertical: 38,
    borderRadius: 6,
    backgroundColor: "#FFF0A8",
    transform: [{ rotate: "-0.4deg" }],
  },
  flowerTakeawayEyebrow: {
    color: "#174FBA",
    fontFamily: "SpaceMono",
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  flowerTakeawayTitle: {
    marginTop: 16,
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 32,
    lineHeight: 39,
  },
  flowerTakeawayBody: {
    marginTop: 16,
    color: palette.muted,
    fontFamily: "DMSans",
    fontSize: 15,
    lineHeight: 24,
  },
});
