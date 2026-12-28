import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import ThoughtPage from "../../components/ThoughtPage";
import { thoughtPalette as palette } from "../../components/thoughtPalette";

const orange = "#EE4D2D";

const FIGMA_URL =
  "https://www.figma.com/design/tVt5gwaRjFVOUHKVSAvUrl/Secret-Santa-x-Shopee";
const PRD_URL =
  "https://docs.google.com/document/d/1zzvMjyPQpa2ZgnxbY7CIE1qUoCqM0xt8jUF94T2VahM/edit?tab=t.0";

const steps = [
  {
    icon: "people-outline",
    title: "Start a group",
    body: "Open Secret Santa from the Me page, set a gift budget and a deadline, and invite friends with a link.",
  },
  {
    icon: "heart-outline",
    title: "Build a wishlist",
    body: "Add real Shopee items to your wishlist, so whoever draws you knows exactly what you would love.",
  },
  {
    icon: "shuffle-outline",
    title: "Draw names",
    body: "The host draws names in one tap. Everyone sees only their own match, and it stays a secret.",
  },
  {
    icon: "gift-outline",
    title: "Shop your match's wishlist",
    body: "Open your match’s wishlist and pick something within budget. If it is empty, gift ideas show up instead.",
  },
  {
    icon: "bag-check-outline",
    title: "Check out and hand it over",
    body: "Check out in a few taps. The gift comes to you, so you can hand it over in person.",
  },
] as const;

const decisions = [
  {
    title: "An empty wishlist still leads somewhere",
    body: "Half the group never fills in a wishlist. Instead of a dead end, the giver lands on a feed of gift ideas within the budget, so there is always a next step.",
    color: "#FFF0A8",
  },
  {
    title: "The gift goes to the giver, not the recipient",
    body: "Secret Santa is about the moment you hand the gift over. Delivering to the giver keeps that moment, and nobody has to share their home address with the group.",
    color: "#FAD4DF",
  },
  {
    title: "A small entry point, not a new tab",
    body: "The Me page stays exactly as it is. Secret Santa lives behind one seasonal sticker button, so it is easy to find in December and easy to hide afterwards.",
    color: "#DCE8FF",
  },
] as const;

const metrics = [
  ["Groups created", "Is the idea pulling people in?"],
  ["Members with a wishlist", "Are people setting it up properly?"],
  [
    "Matches that end in a purchase",
    "Does it actually help people buy the gift?",
  ],
  ["Groups that come back next year", "Does it become a tradition?"],
] as const;

export default function SecretSantaThought() {
  const window = useWindowDimensions();
  // Pre-rendered without a window; match that on the first client render.
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => setHasMounted(true), []);
  const width = hasMounted ? window.width : 0;
  const isCompact = width < 760;
  const isMedium = width < 980;

  return (
    <ThoughtPage title="Secret Santa, right inside Shopee">
      <View style={[styles.hero, isMedium && styles.heroStacked]}>
        <View style={[styles.heroCopy, { width: isMedium ? "100%" : "52%" }]}>
          <Text style={styles.eyebrow}>Product concept · December 2026</Text>
          <Text style={[styles.title, isCompact && styles.titleCompact]}>
            Secret Santa, right inside Shopee
          </Text>
          <Text style={styles.lead}>
            It’s the season of giving, and 12.12 sales make it hard to resist.
            Every year my group chats do the same dance: someone finds a
            name-draw website, someone else starts a wishlist spreadsheet, and
            then we all scroll Shopee asking “what do I even buy?”. So I
            designed a way to draw names, build wishlists and shop the gift in
            one flow.
          </Text>
          <View style={styles.pillRow}>
            {["Product design", "Figma prototype", "PRD"].map((label) => (
              <View key={label} style={styles.pill}>
                <Text style={styles.pillText}>{label}</Text>
              </View>
            ))}
          </View>
          <View style={styles.buttonRow}>
            <Pressable
              onPress={() => Linking.openURL(FIGMA_URL).catch(() => undefined)}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>See the Figma file</Text>
              <Ionicons
                name="arrow-up-outline"
                size={17}
                color={palette.paper}
              />
            </Pressable>
            <Pressable
              onPress={() => Linking.openURL(PRD_URL).catch(() => undefined)}
              style={[styles.primaryButton, styles.secondaryButton]}
            >
              <Text
                style={[styles.primaryButtonText, styles.secondaryButtonText]}
              >
                Read the PRD
              </Text>
              <Ionicons name="arrow-up-outline" size={17} color={orange} />
            </Pressable>
          </View>
        </View>

        <View style={[styles.coverFrame, { width: isMedium ? "100%" : "40%" }]}>
          <View style={styles.coverTape} />
          <View style={styles.coverViewport}>
            <Image
              source={require("../../assets/images/secret-santa/cover.jpg")}
              style={styles.cover}
              resizeMode="cover"
              accessibilityLabel="Three phone screens: a wishlist, a Secret Santa match reveal and a saved item"
            />
          </View>
        </View>
      </View>

      <View style={styles.problem}>
        <Text style={styles.sectionEyebrow}>The problem</Text>
        <Text style={styles.problemText}>
          Secret Santa is spread across three apps. The draw happens in one,
          wishlists live in a chat or a spreadsheet, and the shopping happens
          somewhere else. By the time you get to the shop, you’ve lost the
          wishlist, and you’re guessing again.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>How it works</Text>
      <View style={styles.steps}>
        {steps.map((step, index) => (
          <View
            key={step.title}
            style={[styles.step, { width: isMedium ? "100%" : "31.5%" }]}
          >
            <View style={styles.stepTop}>
              <Text style={styles.stepNumber}>0{index + 1}</Text>
              <View style={styles.stepIcon}>
                <Ionicons name={step.icon} size={20} color={orange} />
              </View>
            </View>
            <Text style={styles.stepTitle}>{step.title}</Text>
            <Text style={styles.stepBody}>{step.body}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Decisions I made along the way</Text>
      <View style={styles.decisions}>
        {decisions.map((decision, index) => (
          <View
            key={decision.title}
            style={[
              styles.decision,
              {
                backgroundColor: decision.color,
                width: isMedium ? "100%" : "31.5%",
              },
              !isMedium &&
                (index % 2 === 0 ? styles.tiltLeft : styles.tiltRight),
            ]}
          >
            <Text style={styles.decisionTitle}>{decision.title}</Text>
            <Text style={styles.decisionBody}>{decision.body}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>What I would measure</Text>
      <View style={styles.metrics}>
        {metrics.map(([metric, question], index) => (
          <View
            key={metric}
            style={[styles.metricRow, index > 0 && styles.metricDivider]}
          >
            <Text style={styles.metricName}>{metric}</Text>
            <Text style={styles.metricQuestion}>{question}</Text>
          </View>
        ))}
      </View>

      <View style={styles.takeaway}>
        <Text style={styles.takeawayEyebrow}>How I made it</Text>
        <Text style={styles.takeawayTitle}>
          A PRD, a full Figma prototype, and a lot of iterating.
        </Text>
        <Text style={styles.takeawayBody}>
          I wrote the PRD first, then designed and prototyped every screen
          together with Claude, which worked right inside my Figma file. The fun
          part was cutting things: every “+” button and extra screen had to earn
          its place.
        </Text>
        <Text style={styles.disclaimer}>
          A personal side project. This is my own concept and not an official
          Shopee feature.
        </Text>
      </View>
    </ThoughtPage>
  );
}

const styles = StyleSheet.create({
  hero: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 40,
  },
  heroStacked: { flexDirection: "column", alignItems: "stretch" },
  heroCopy: { minWidth: 0 },
  eyebrow: {
    color: orange,
    fontFamily: "SpaceMono",
    fontSize: 12,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 20,
  },
  title: {
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 54,
    lineHeight: 58,
    letterSpacing: -2,
  },
  titleCompact: { fontSize: 38, lineHeight: 42, letterSpacing: -1 },
  lead: {
    marginTop: 22,
    color: palette.muted,
    fontFamily: "DMSans",
    fontSize: 17,
    lineHeight: 27,
  },
  pillRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 24 },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E9B7A6",
    backgroundColor: "#FFF1EA",
  },
  pillText: { color: "#A5371F", fontFamily: "DMSansSemiBold", fontSize: 12 },
  buttonRow: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginTop: 28 },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: orange,
    backgroundColor: orange,
  },
  secondaryButton: { backgroundColor: palette.paper },
  primaryButtonText: {
    color: palette.paper,
    fontFamily: "DMSansBold",
    fontSize: 15,
  },
  secondaryButtonText: { color: orange },
  coverFrame: {
    alignSelf: "center",
    maxWidth: 420,
    padding: 12,
    borderRadius: 4,
    backgroundColor: palette.paper,
    transform: [{ rotate: "2deg" }],
    shadowColor: "#31304A",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  coverTape: {
    position: "absolute",
    zIndex: 2,
    top: -10,
    left: "36%",
    width: 110,
    height: 28,
    backgroundColor: "rgba(255,222,131,0.9)",
    transform: [{ rotate: "-4deg" }],
  },
  coverViewport: {
    width: "100%",
    aspectRatio: 4 / 5,
    overflow: "hidden",
    borderRadius: 2,
  },
  cover: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  problem: {
    marginTop: 80,
    paddingHorizontal: 36,
    paddingVertical: 32,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: orange,
    borderRadius: 6,
    backgroundColor: palette.paper,
  },
  sectionEyebrow: {
    color: orange,
    fontFamily: "SpaceMono",
    fontSize: 11,
    letterSpacing: 1.6,
    textTransform: "uppercase",
  },
  problemText: {
    marginTop: 14,
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 24,
    lineHeight: 33,
  },
  sectionTitle: {
    marginTop: 80,
    marginBottom: 26,
    paddingBottom: 16,
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 30,
    borderBottomWidth: 2,
    borderBottomColor: palette.ink,
    borderStyle: "dashed",
  },
  steps: { flexDirection: "row", flexWrap: "wrap", gap: 20 },
  step: {
    minWidth: 0,
    padding: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#E7D6C8",
    backgroundColor: palette.paper,
  },
  stepTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  stepNumber: { color: orange, fontFamily: "SpaceMono", fontSize: 12 },
  stepIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFE3D8",
  },
  stepTitle: {
    marginTop: 16,
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 21,
  },
  stepBody: {
    marginTop: 8,
    color: palette.muted,
    fontFamily: "DMSans",
    fontSize: 14.5,
    lineHeight: 22,
  },
  decisions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
    alignItems: "flex-start",
  },
  decision: { minWidth: 0, padding: 24, borderRadius: 5 },
  tiltLeft: { transform: [{ rotate: "-1deg" }] },
  tiltRight: { transform: [{ rotate: "1deg" }] },
  decisionTitle: {
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 21,
    lineHeight: 26,
  },
  decisionBody: {
    marginTop: 10,
    color: "#55526A",
    fontFamily: "DMSans",
    fontSize: 14.5,
    lineHeight: 22,
  },
  metrics: {
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#E7D6C8",
    backgroundColor: palette.paper,
  },
  metricRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 18,
  },
  metricDivider: { borderTopWidth: 1, borderTopColor: "#EFE3D8" },
  metricName: { color: palette.ink, fontFamily: "DMSansBold", fontSize: 16 },
  metricQuestion: { color: palette.muted, fontFamily: "DMSans", fontSize: 15 },
  takeaway: {
    marginTop: 80,
    paddingHorizontal: 36,
    paddingVertical: 34,
    borderRadius: 6,
    backgroundColor: "#FFE3D8",
    transform: [{ rotate: "-0.4deg" }],
  },
  takeawayEyebrow: {
    color: "#A5371F",
    fontFamily: "SpaceMono",
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  takeawayTitle: {
    marginTop: 14,
    color: palette.ink,
    fontFamily: "CooperHewittBold",
    fontSize: 28,
    lineHeight: 35,
  },
  takeawayBody: {
    marginTop: 14,
    color: palette.muted,
    fontFamily: "DMSans",
    fontSize: 15.5,
    lineHeight: 25,
  },
  disclaimer: {
    marginTop: 18,
    color: "#8A6E64",
    fontFamily: "SpaceMono",
    fontSize: 11,
    lineHeight: 17,
  },
});
